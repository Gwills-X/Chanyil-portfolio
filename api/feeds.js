export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  const pageId = process.env.FB_PAGE_ID;
  const accessToken = process.env.FB_PAGE_ACCESS_TOKEN;
  const version = process.env.FB_GRAPH_API_VERSION || "v27.0";

  const youtubeApiKey = process.env.YOUTUBE_API_KEY;
  const youtubeHandle = "ChannelleChayil";

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Retrieve Facebook posts
  const getFacebookPosts = async () => {
    if (!pageId || !accessToken) {
      throw new Error("Facebook API configuration is missing.");
    }

    const fields = [
      "id",
      "message",
      "created_time",
      "permalink_url",
      "full_picture",
      "attachments{media_type,media,url}",
    ].join(",");

    const url = new URL(
      `https://graph.facebook.com/${version}/${pageId}/posts`,
    );

    url.searchParams.set("fields", fields);
    url.searchParams.set("limit", "12");
    url.searchParams.set("access_token", accessToken);

    const response = await fetch(url.toString());
    const result = await response.json();

    if (!response.ok || result.error) {
      throw new Error(
        result.error?.message || "Unable to retrieve Facebook posts.",
      );
    }

    return (result.data || []).map((post) => ({
      id: post.id,
      platform: "facebook",
      author: "Channelle Chayil",
      title: "Channelle Chayil",
      caption: post.message || "",
      date: post.created_time || null,
      dateLabel: formatDate(post.created_time),
      image: post.full_picture || null,
      url: post.permalink_url || null,
      category: "Facebook",
      mediaType: post.attachments?.data?.[0]?.media_type || "text",
    }));
  };

  // Retrieve YouTube videos
  const getYouTubeVideos = async () => {
    if (!youtubeApiKey) {
      throw new Error("YouTube API key is missing.");
    }

    // Find the channel using its YouTube handle
    const channelUrl = new URL(
      "https://www.googleapis.com/youtube/v3/channels",
    );

    channelUrl.searchParams.set("part", "snippet,contentDetails");

    channelUrl.searchParams.set("forHandle", youtubeHandle);
    channelUrl.searchParams.set("key", youtubeApiKey);

    const channelResponse = await fetch(channelUrl.toString());
    const channelResult = await channelResponse.json();

    if (!channelResponse.ok || channelResult.error) {
      throw new Error(
        channelResult.error?.message ||
          "Unable to retrieve the YouTube channel.",
      );
    }

    const channel = channelResult.items?.[0];

    if (!channel) {
      throw new Error("YouTube channel @ChannelleChayil was not found.");
    }

    const uploadsPlaylistId = channel.contentDetails?.relatedPlaylists?.uploads;

    if (!uploadsPlaylistId) {
      throw new Error("YouTube uploads playlist was not found.");
    }

    // Retrieve the latest uploaded videos
    const videosUrl = new URL(
      "https://www.googleapis.com/youtube/v3/playlistItems",
    );

    videosUrl.searchParams.set("part", "snippet,contentDetails");

    videosUrl.searchParams.set("playlistId", uploadsPlaylistId);
    videosUrl.searchParams.set("maxResults", "12");
    videosUrl.searchParams.set("key", youtubeApiKey);

    const videosResponse = await fetch(videosUrl.toString());
    const videosResult = await videosResponse.json();

    if (!videosResponse.ok || videosResult.error) {
      throw new Error(
        videosResult.error?.message || "Unable to retrieve YouTube videos.",
      );
    }

    return (videosResult.items || [])
      .map((item) => {
        const videoId = item.contentDetails?.videoId;
        const snippet = item.snippet;

        if (!videoId || !snippet) return null;

        const thumbnail =
          snippet.thumbnails?.maxres?.url ||
          snippet.thumbnails?.standard?.url ||
          snippet.thumbnails?.high?.url ||
          snippet.thumbnails?.medium?.url ||
          snippet.thumbnails?.default?.url ||
          null;

        const publishedAt =
          snippet.publishedAt || item.contentDetails?.videoPublishedAt || null;

        return {
          id: `youtube-${videoId}`,
          platform: "youtube",
          author: "Channelle Chayil",
          title: snippet.title || "YouTube Video",
          caption: snippet.description || "",
          date: publishedAt,
          dateLabel: formatDate(publishedAt),
          image: thumbnail,
          url: `https://www.youtube.com/watch?v=${videoId}`,
          category: "YouTube",
          mediaType: "video",
        };
      })
      .filter(Boolean);
  };

  try {
    // Fetch both platforms independently
    const [facebookResult, youtubeResult] = await Promise.allSettled([
      getFacebookPosts(),
      getYouTubeVideos(),
    ]);

    const posts = [];
    const errors = {};

    if (facebookResult.status === "fulfilled") {
      posts.push(...facebookResult.value);
    } else {
      errors.facebook = facebookResult.reason?.message;
      console.error("Facebook feed error:", errors.facebook);
    }

    if (youtubeResult.status === "fulfilled") {
      posts.push(...youtubeResult.value);
    } else {
      errors.youtube = youtubeResult.reason?.message;
      console.error("YouTube feed error:", errors.youtube);
    }

    // Show newest posts first
    posts.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=600",
    );

    if (posts.length === 0) {
      return res.status(502).json({
        success: false,
        message: "Unable to retrieve social media posts.",
        errors,
        posts: [],
      });
    }

    return res.status(200).json({
      success: true,
      count: posts.length,
      platforms: {
        facebook: facebookResult.status === "fulfilled",
        youtube: youtubeResult.status === "fulfilled",
      },
      errors,
      posts,
    });
  } catch (error) {
    console.error("Social feed request failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while loading the feeds.",
    });
  }
}
