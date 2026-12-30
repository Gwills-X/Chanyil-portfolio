import React, { useEffect, useMemo, useState } from "react";
import { FaRss } from "react-icons/fa6";

import { feedPlatforms } from "../data/feedData";

import {
  FeedFilters,
  FeedGrid,
  FeedSkeleton,
  FeedEmptyState,
} from "../components/feeds/FeedComponents";

const Feeds = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeeds = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch("/api/feeds");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load social media posts.",
          );
        }

        setPosts(result.posts || []);
      } catch (err) {
        console.error("Feeds loading error:", err);
        setError(err.message || "Something went wrong while loading posts.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeeds();
  }, []);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return posts;

    return posts.filter((post) => post.platform === activeFilter);
  }, [activeFilter, posts]);

  return (
    <main className='min-h-screen bg-[#faf9f6]'>
      {/* Hero section */}
      <section className='relative overflow-hidden bg-neutral-950 px-5 py-20 text-white sm:py-28'>
        <div className='pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl' />

        <div className='relative mx-auto max-w-7xl'>
          <div className='mb-6 flex items-center gap-3'>
            <span className='h-px w-10 bg-amber-400' />
            <span className='text-xs font-bold uppercase tracking-[0.3em] text-amber-400'>
              Stay Connected
            </span>
          </div>

          <h1 className='max-w-3xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl'>
            Our Stories.
            <span className='block text-amber-400'>Our Impact.</span>
          </h1>

          <p className='mt-7 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg'>
            Stay connected with everything happening across Chayil Ministries.
            Explore our latest updates, messages, moments and stories from
            across our social media platforms.
          </p>

          <div className='mt-9 flex items-center gap-3 text-sm font-medium text-neutral-400'>
            <FaRss className='text-amber-400' />
            <span>One place. All our updates.</span>
          </div>
        </div>
      </section>

      {/* Feed section */}
      <section className='px-5 py-16 sm:py-20'>
        <div className='mx-auto max-w-7xl'>
          <div className='mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end'>
            <div>
              <p className='mb-3 text-xs font-bold uppercase tracking-[0.25em] text-amber-700'>
                Explore Our Platforms
              </p>

              <h2 className='text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl'>
                From Our Socials
              </h2>

              <p className='mt-3 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base'>
                Catch up on the latest content, wherever you follow us.
              </p>
            </div>

            <div className='flex items-center gap-2 text-sm text-neutral-400'>
              <span className='h-2 w-2 rounded-full bg-amber-500' />
              {filteredPosts.length} posts
            </div>
          </div>

          {/* Platform filters */}
          <div className='mb-9 border-b border-neutral-200 pb-5'>
            <FeedFilters
              platforms={feedPlatforms}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />
          </div>

          {/* Posts */}
          {isLoading ? (
            <FeedSkeleton />
          ) : error ? (
            <div className='rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center'>
              <p className='font-semibold text-red-700'>
                Unable to load social media posts
              </p>
              <p className='mt-2 text-sm text-red-600'>{error}</p>

              <button
                type='button'
                onClick={() => window.location.reload()}
                className='mt-5 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800'>
                Try Again
              </button>
            </div>
          ) : filteredPosts.length > 0 ? (
            <FeedGrid posts={filteredPosts} />
          ) : (
            <FeedEmptyState
              title='No posts found'
              description='There are currently no posts available from this platform. Check back later for updates.'
              onReset={() => setActiveFilter("all")}
            />
          )}

          {/* Live feed notice */}
          {!isLoading && !error && posts.length > 0 && (
            <div className='mt-12 flex flex-col items-center justify-center border-t border-neutral-200 pt-8 text-center'>
              <p className='text-xs leading-6 text-neutral-400'>
                Showing the latest available posts from our connected social
                media platforms.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className='px-5 pb-20'>
        <div className='mx-auto max-w-7xl overflow-hidden rounded-3xl bg-amber-50 px-6 py-12 text-center sm:px-12 sm:py-16'>
          <div className='mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-amber-700 shadow-sm'>
            <FaRss size={22} />
          </div>

          <h2 className='mt-6 text-2xl font-bold text-neutral-950 sm:text-3xl'>
            Be Part of the Story
          </h2>

          <p className='mx-auto mt-3 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base'>
            Follow our journey and stay updated with the work, messages and
            moments happening across Chayil Ministries.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Feeds;
