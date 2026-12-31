import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaArrowUpRightFromSquare,
  FaRegClock,
  FaRss,
} from "react-icons/fa6";

const platformDetails = {
  facebook: {
    name: "Facebook",
    icon: FaFacebookF,
    color: "text-blue-600",
    background: "bg-blue-50",
  },

  youtube: {
    name: "YouTube",
    icon: FaYoutube,
    color: "text-red-600",
    background: "bg-red-50",
  },
};

// Platform filters
export const FeedFilters = ({ platforms, activeFilter, onChange }) => {
  return (
    <div className='flex gap-2 overflow-x-auto pb-2 scrollbar-hide'>
      {platforms.map((platform) => (
        <button
          key={platform.id}
          type='button'
          onClick={() => onChange(platform.id)}
          className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
            activeFilter === platform.id
              ? "bg-neutral-950 text-white shadow-md"
              : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
          }`}>
          {platform.label}
        </button>
      ))}
    </div>
  );
};

// Individual social media post
export const FeedCard = ({ post }) => {
  const platform = platformDetails[post.platform];
  const PlatformIcon = platform?.icon || FaRss;

  const background =
    post.platform === "instagram"
      ? "bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100"
      : post.platform === "facebook"
        ? "bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100"
        : post.platform === "youtube"
          ? "bg-gradient-to-br from-red-100 via-orange-50 to-rose-100"
          : "bg-gradient-to-br from-neutral-200 via-neutral-100 to-slate-200";

  return (
    <article className='group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'>
      {/* Post visual */}
      <div
        className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden ${background}`}>
        {post.image ? (
          <img
            src={post.image}
            alt={
              post.imageAlt ||
              post.title ||
              "Channelle Chayil social media post"
            }
            loading='lazy'
            className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className='flex flex-col items-center gap-3'>
            <div className='flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 text-neutral-800 shadow-sm'>
              <PlatformIcon size={30} />
            </div>

            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500'>
              {post.category || "Ministry Feed"}
            </span>
          </div>
        )}

        {/* Platform icon */}
        <div
          className={`absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ${
            platform?.color || "text-neutral-700"
          }`}>
          <PlatformIcon size={17} />
        </div>
      </div>

      {/* Post details */}
      <div className='flex flex-1 flex-col p-5'>
        {/* Account information */}
        <div className='mb-4 flex items-center gap-2'>
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              platform?.background || "bg-neutral-100"
            } ${platform?.color || "text-neutral-700"}`}>
            <PlatformIcon size={15} />
          </div>

          <div className='min-w-0'>
            <p className='truncate text-sm font-bold text-neutral-900'>
              {post.author || "Channelle Chayil"}
            </p>

            <p className='text-xs text-neutral-500'>
              {platform?.name || "Social Media"}
            </p>
          </div>
        </div>

        {/* YouTube video title */}
        {post.platform === "youtube" && post.title && (
          <h3 className='mb-2 line-clamp-2 text-sm font-bold leading-6 text-neutral-900'>
            {post.title}
          </h3>
        )}

        {/* Post caption */}
        <p className='line-clamp-4 flex-1 whitespace-pre-line text-sm leading-7 text-neutral-600'>
          {post.caption?.trim() || "View this post on our social media page."}
        </p>

        {/* Post footer */}
        <div className='mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-4'>
          <span className='flex items-center gap-2 text-xs text-neutral-400'>
            <FaRegClock size={12} />
            {post.dateLabel || "Social media post"}
          </span>

          {post.url ? (
            <a
              href={post.url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex shrink-0 items-center gap-2 text-xs font-bold text-neutral-900 transition-colors hover:text-amber-700'>
              View post
              <FaArrowUpRightFromSquare size={11} />
            </a>
          ) : (
            <span className='text-xs font-semibold text-neutral-400'>
              Unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

// Displays the post collection
export const FeedGrid = ({ posts }) => {
  return (
    <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'>
      {posts.map((post) => (
        <FeedCard key={post.id} post={post} />
      ))}
    </div>
  );
};

// Loading placeholders
export const FeedSkeleton = ({ count = 6 }) => {
  return (
    <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className='overflow-hidden rounded-2xl border border-neutral-200 bg-white'>
          <div className='aspect-[16/10] animate-pulse bg-neutral-200' />

          <div className='space-y-4 p-5'>
            <div className='h-4 w-2/3 animate-pulse rounded bg-neutral-200' />
            <div className='h-3 w-1/3 animate-pulse rounded bg-neutral-100' />
            <div className='h-3 w-full animate-pulse rounded bg-neutral-100' />
            <div className='h-3 w-4/5 animate-pulse rounded bg-neutral-100' />
          </div>
        </div>
      ))}
    </div>
  );
};

// Empty state
export const FeedEmptyState = ({
  title = "Nothing to show yet",
  description = "There are no posts available in this category right now.",
  onReset,
  buttonLabel = "View all posts",
}) => {
  return (
    <div className='flex flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-16 text-center'>
      <div className='mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-neutral-400 shadow-sm'>
        <FaRss size={25} />
      </div>

      <h3 className='text-xl font-bold text-neutral-900'>{title}</h3>

      <p className='mt-2 max-w-md text-sm leading-7 text-neutral-500'>
        {description}
      </p>

      {onReset && (
        <button
          type='button'
          onClick={onReset}
          className='mt-6 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700'>
          {buttonLabel}
        </button>
      )}
    </div>
  );
};
