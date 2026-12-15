import { Link, useSearchParams } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";
import TrackListItem from "./TrackListItem";

const fetchTracks = async (pageParam, searchParams) => {
  const searchParamsObj = Object.fromEntries([...searchParams]);

  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`, {
    params: { page: pageParam, limit: 12, ...searchParamsObj },
  });

  if (
    !Array.isArray(res.data?.posts) ||
    res.data.posts.some(
      (track) => !track || typeof track !== "object" || typeof track._id !== "string"
    )
  ) {
    throw new Error("The music service returned invalid track data.");
  }

  return res.data;
};

const RowSkeleton = () => (
  <div className="flex items-center gap-4 border-b border-line py-4">
    <div className="skeleton-shimmer h-16 w-16 rounded-lg sm:h-20 sm:w-20" />
    <div className="flex-1 space-y-2.5">
      <div className="skeleton-shimmer h-5 w-2/3 rounded" />
      <div className="skeleton-shimmer h-4 w-1/3 rounded" />
    </div>
    <div className="skeleton-shimmer h-10 w-10 rounded-full" />
  </div>
);

const TrackList = () => {
  const [searchParams] = useSearchParams();

  const { data, error, fetchNextPage, hasNextPage, isFetchingNextPage, status, refetch } =
    useInfiniteQuery({
      queryKey: ["tracks", searchParams.toString()],
      queryFn: ({ pageParam = 1 }) => fetchTracks(pageParam, searchParams),
      initialPageParam: 1,
      getNextPageParam: (lastPage, pages) => (lastPage.hasMore ? pages.length + 1 : undefined),
    });

  if (status === "pending") {
    return (
      <div aria-busy="true" aria-label="Loading music">
        {Array.from({ length: 5 }).map((_, i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="panel p-6">
        <p className="font-semibold">We couldn't load the music.</p>
        <p className="mt-1 text-sm text-mute">{error.message}</p>
        <button type="button" onClick={() => refetch()} className="btn btn-primary mt-4">
          Try again
        </button>
      </div>
    );
  }

  const allTracks = data?.pages?.flatMap((page) => page.posts) || [];

  if (!allTracks.length) {
    return (
      <div className="panel p-8 text-center">
        <p className="font-display text-xl font-semibold">No songs match that.</p>
        <p className="mt-1 text-sm text-mute">Try a different word, or clear the filters.</p>
        <Link to="/tracks" className="btn btn-primary mt-5">
          Show all music
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ul>
        {allTracks.map((track) => (
          <TrackListItem key={track._id} track={track} />
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        {hasNextPage ? (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="btn btn-ghost px-6"
          >
            {isFetchingNextPage ? "Loading…" : "Load more songs"}
          </button>
        ) : (
          <p className="text-sm text-mute">You've reached the end.</p>
        )}
      </div>
    </div>
  );
};

export default TrackList;
