import { useUser, useAuth } from "@clerk/clerk-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BookmarkIcon, EditIcon, StarIcon, TrashIcon } from "./Icons";
import { getErrorMessage } from "../lib/errors";

const TrackMenuActions = ({ track }) => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: savedTracks } = useQuery({
    queryKey: ["savedTracks"],
    queryFn: async () => {
      const token = await getToken();
      return axios.get(`${import.meta.env.VITE_API_URL}/users/saved`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    enabled: !!user,
  });

  const isAdmin = user?.publicMetadata?.role === "admin";
  const isSaved = savedTracks?.data?.some((p) => p === track._id) || false;

  const authed = async (config) => {
    const token = await getToken();
    return axios({
      ...config,
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  const deleteMutation = useMutation({
    mutationFn: () =>
      authed({ method: "delete", url: `${import.meta.env.VITE_API_URL}/posts/${track._id}` }),
    onSuccess: () => {
      toast.success("Track deleted");
      queryClient.invalidateQueries();
      navigate("/");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const saveMutation = useMutation({
    mutationFn: () =>
      authed({
        method: "patch",
        url: `${import.meta.env.VITE_API_URL}/users/save`,
        data: { postId: track._id },
      }),
    onSuccess: () => {
      toast.success(isSaved ? "Removed from saved" : "Saved to your list");
      queryClient.invalidateQueries({ queryKey: ["savedTracks"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const featureMutation = useMutation({
    mutationFn: () =>
      authed({
        method: "patch",
        url: `${import.meta.env.VITE_API_URL}/posts/feature`,
        data: { postId: track._id },
      }),
    onSuccess: () => {
      toast.success(track.isFeatured ? "Removed from featured" : "Added to featured");
      queryClient.invalidateQueries({ queryKey: ["track", track.slug] });
      queryClient.invalidateQueries({ queryKey: ["featuredTracks"] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleSave = () => {
    if (!user) return navigate("/login");
    saveMutation.mutate();
  };

  const handleDelete = () => {
    if (window.confirm(`Delete “${track.title}”? This can't be undone.`)) {
      deleteMutation.mutate();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleSave}
        disabled={saveMutation.isPending}
        aria-pressed={isSaved}
        className="btn btn-ghost"
      >
        <BookmarkIcon filled={isSaved} />
        {isSaved ? "Saved" : "Save"}
      </button>

      {isAdmin && (
        <>
          <Link to={`/cpanel/tracks/${track._id}/edit`} className="btn btn-ghost">
            <EditIcon />
            Edit
          </Link>
          <button
            type="button"
            onClick={() => featureMutation.mutate()}
            disabled={featureMutation.isPending}
            aria-pressed={!!track.isFeatured}
            className="btn btn-ghost"
          >
            <StarIcon filled={!!track.isFeatured} />
            {track.isFeatured ? "Featured" : "Feature"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="btn btn-danger"
          >
            <TrashIcon />
            {deleteMutation.isPending ? "Deleting…" : "Delete"}
          </button>
        </>
      )}
    </div>
  );
};

export default TrackMenuActions;
