export default async function handler(req, res) {
  // Only allow GET requests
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

  // Check required environment variables
  if (!pageId || !accessToken) {
    return res.status(500).json({
      success: false,
      message: "Facebook API configuration is missing.",
    });
  }

  try {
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
      console.error("Facebook Graph API error:", {
        code: result.error?.code,
        type: result.error?.type,
        message: result.error?.message,
      });

      return res.status(502).json({
        success: false,
        message: "Unable to retrieve Facebook posts.",
      });
    }

    const posts = (result.data || []).map((post) => ({
      id: post.id,
      platform: "facebook",
      title: "Channelle Chayil",
      caption: post.message || "",
      date: post.created_time || null,
      dateLabel: post.created_time
        ? new Date(post.created_time).toLocaleDateString("en-NG", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "",
      image: post.full_picture || null,
      url: post.permalink_url || null,
      category: "Facebook",
      mediaType: post.attachments?.data?.[0]?.media_type || "text",
    }));

    // Cache successful responses for five minutes
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=600",
    );

    return res.status(200).json({
      success: true,
      platform: "facebook",
      count: posts.length,
      posts,
    });
  } catch (error) {
    console.error("Facebook feed request failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while loading the feed.",
    });
  }
}
