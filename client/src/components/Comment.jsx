import { format } from "timeago.js";
import Image from "./Image";
import { useAuth, useUser } from "@clerk/clerk-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axios from "axios";
import { getErrorMessage } from "../lib/errors";

const Comment = ({ comment, trackId, pending = false }) => {
  const { user } = useUser();
  const { getToken } = useAuth();
  const role = user?.publicMetadata?.role;
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/comments/${comment._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", trackId] });
      toast.success("Comment deleted");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const canDelete =
    !pending && user && (comment.user?.username === user.username || role === "admin");

  return (
    <article className={`panel p-5 ${pending ? "opacity-60" : ""}`}>
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {comment.user?.img ? (
          <Image
            src={comment.user.img}
            className="h-9 w-9 rounded-full object-cover"
            w="36"
            h="36"
            alt=""
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-raised text-sm font-semibold text-gilt"
          >
            {(comment.user?.username || "?").slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="font-semibold">{comment.user?.username || "Listener"}</span>
        <span className="text-sm text-mute">{pending ? "Posting…" : format(comment.createdAt)}</span>
        {canDelete && (
          <button
            type="button"
            className="ml-auto text-sm font-medium text-danger hover:underline disabled:opacity-50"
            onClick={() => {
              if (window.confirm("Delete this comment?")) mutation.mutate();
            }}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Deleting…" : "Delete"}
          </button>
        )}
      </header>
      <p className="mt-3 whitespace-pre-line break-words leading-7 text-ink/85">{comment.desc}</p>
    </article>
  );
};

export default Comment;
