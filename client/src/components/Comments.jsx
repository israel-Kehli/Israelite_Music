import axios from "axios";
import { Link } from "react-router-dom";
import Comment from "./Comment";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth, useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import TextSkeleton from "./TextSkeleton";
import { getErrorMessage } from "../lib/errors";

const fetchComments = async (trackId) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/comments/${trackId}`);
  return res.data;
};

const Comments = ({ trackId }) => {
  const { user, isSignedIn } = useUser();
  const { getToken } = useAuth();

  const { isPending, error, data } = useQuery({
    queryKey: ["comments", trackId],
    queryFn: () => fetchComments(trackId),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (newComment) => {
      const token = await getToken();
      return axios.post(`${import.meta.env.VITE_API_URL}/comments/${trackId}`, newComment, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", trackId] });
      toast.success("Comment posted");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const desc = new FormData(form).get("desc")?.toString().trim();

    if (!desc) {
      toast.info("Write a comment first.");
      return;
    }

    mutation.mutate({ desc }, { onSuccess: () => form.reset() });
  };

  return (
    <section aria-labelledby="comments-heading" className="mt-16 border-t border-line pt-10">
      <h2 id="comments-heading" className="text-2xl font-bold">
        Comments
      </h2>

      {isSignedIn ? (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
          <label htmlFor="comment-desc" className="sr-only">
            Your comment
          </label>
          <textarea
            id="comment-desc"
            name="desc"
            placeholder="Share what this song means to you"
            className="field min-h-28 resize-y"
          />
          <button type="submit" className="btn btn-primary w-max" disabled={mutation.isPending}>
            {mutation.isPending ? "Posting…" : "Post comment"}
          </button>
        </form>
      ) : (
        <p className="panel mt-5 p-5 text-mute">
          <Link to="/login" className="font-semibold text-gilt underline-offset-4 hover:underline">
            Sign in
          </Link>{" "}
          to leave a comment.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4">
        {isPending ? (
          <div className="panel p-5">
            <TextSkeleton lines={3} />
          </div>
        ) : error ? (
          <p role="alert" className="panel p-5 text-sm text-danger">
            Comments didn't load. Refresh the page to try again.
          </p>
        ) : (
          <>
            {mutation.isPending && user && (
              <Comment
                comment={{
                  desc: mutation.variables.desc,
                  createdAt: new Date(),
                  user: { img: user.imageUrl, username: user.username },
                }}
                pending
              />
            )}
            {data?.length ? (
              data.map((comment) => (
                <Comment key={comment._id} comment={comment} trackId={trackId} />
              ))
            ) : (
              <p className="text-mute">No comments yet. Be the first to say something.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Comments;
