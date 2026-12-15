import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import TrackCard from "./TrackCard";

const fetchLatest = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts`, {
    params: { page: 1, limit: 8, sort: "newest" },
  });
  return res.data?.posts || [];
};

const TrackGrid = () => {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["latestGrid"],
    queryFn: fetchLatest,
  });

  return (
    <section aria-labelledby="latest-heading">
      <div className="flex items-end justify-between gap-4">
        <h2 id="latest-heading" className="text-3xl font-bold md:text-4xl">
          New releases
        </h2>
        <Link to="/tracks" className="text-sm font-semibold text-gilt underline-offset-4 hover:underline">
          See all music
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {isPending &&
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i}>
              <div className="skeleton-shimmer aspect-square w-full rounded-xl" />
              <div className="skeleton-shimmer mt-3 h-5 w-3/4 rounded" />
              <div className="skeleton-shimmer mt-2 h-4 w-1/2 rounded" />
            </div>
          ))}
        {data?.map((track) => (
          <TrackCard key={track._id} track={track} />
        ))}
      </div>

      {error && (
        <div role="alert" className="panel mt-6 p-6">
          <p className="font-semibold">New releases didn't load.</p>
          <button type="button" onClick={() => refetch()} className="btn btn-primary mt-3">
            Try again
          </button>
        </div>
      )}
      {!isPending && !error && !data?.length && (
        <p className="panel mt-6 p-6 text-mute">No songs yet. New music will appear here.</p>
      )}
    </section>
  );
};

export default TrackGrid;
