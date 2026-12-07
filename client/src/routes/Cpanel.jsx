import { useAuth, useUser } from "@clerk/clerk-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import Notice from "../components/Notice";
import { getErrorMessage } from "../lib/errors";

const fetchGenres = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
  return res.data;
};

const fetchTracks = async () => {
  const res = await axios.get(
    `${import.meta.env.VITE_API_URL}/posts?page=1&limit=50`
  );
  return res.data?.posts || [];
};

const Cpanel = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const isAdmin = user?.publicMetadata?.role === "admin";

  const [newCategory, setNewCategory] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editingCategoryName, setEditingCategoryName] = useState("");

  const {
    isPending: categoriesPending,
    error: categoriesError,
    data: categories,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchGenres,
  });

  const {
    isPending: tracksPending,
    error: tracksError,
    data: tracks,
  } = useQuery({
    queryKey: ["cpanelTracks"],
    queryFn: fetchTracks,
    enabled: isAdmin,
  });

  const createCategoryMutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.post(
        `${import.meta.env.VITE_API_URL}/categories`,
        { name: newCategory },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: () => {
      toast.success("Genre created");
      setNewCategory("");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, name }) => {
      const token = await getToken();
      return axios.put(
        `${import.meta.env.VITE_API_URL}/categories/${id}`,
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: () => {
      toast.success("Genre updated");
      setEditingCategoryId(null);
      setEditingCategoryName("");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id) => {
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/categories/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    },
    onSuccess: () => {
      toast.success("Genre deleted");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const deleteTrackMutation = useMutation({
    mutationFn: async (id) => {
      const token = await getToken();
      return axios.delete(`${import.meta.env.VITE_API_URL}/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    },
    onSuccess: () => {
      toast.success("Track deleted");
      queryClient.invalidateQueries({ queryKey: ["cpanelTracks"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  if (!isLoaded) {
    return <p className="py-24 text-center text-mute">Loading…</p>;
  }

  if (!isSignedIn) {
    return <Notice title="Sign in to open the studio" to="/login" action="Sign in" />;
  }

  if (!isAdmin) {
    return <Notice title="Admins only" text="Your account can't manage music." to="/" action="Back home" />;
  }

  return (
    <div className="flex flex-col gap-12 py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold md:text-5xl">Studio</h1>
          <p className="mt-2 text-mute">Manage your songs and genres.</p>
        </div>
        <Link to="/write" className="btn btn-primary px-6 py-3">
          Upload music
        </Link>
      </div>

      <section aria-labelledby="tracks-heading">
        <h2 id="tracks-heading" className="text-2xl font-bold">
          Songs
        </h2>
        <div className="mt-5">
          {tracksPending ? (
            <p className="text-mute">Loading…</p>
          ) : tracksError ? (
            <p role="alert" className="text-danger">
              Songs didn't load. Refresh to try again.
            </p>
          ) : !tracks?.length ? (
            <p className="panel p-6 text-mute">No songs yet. Upload your first one.</p>
          ) : (
            <ul className="panel divide-y divide-line">
              {tracks.map((track) => (
                <li
                  key={track._id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{track.title}</p>
                    <p className="mt-0.5 flex flex-wrap gap-x-3 text-sm text-mute">
                      <span className="capitalize">{track.category}</span>
                      <span>{track.audio ? "Has audio" : "No audio"}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/${track.slug}`} className="btn btn-ghost btn-sm">
                      View
                    </Link>
                    <Link to={`/cpanel/tracks/${track._id}/edit`} className="btn btn-ghost btn-sm">
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete “${track.title}”? This can't be undone.`)) {
                          deleteTrackMutation.mutate(track._id);
                        }
                      }}
                      disabled={deleteTrackMutation.isPending}
                      className="btn btn-danger btn-sm"
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-labelledby="genres-heading">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="genres-heading" className="text-2xl font-bold">
            Genres
          </h2>
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (newCategory.trim()) createCategoryMutation.mutate();
            }}
          >
            <label htmlFor="new-genre" className="sr-only">
              New genre name
            </label>
            <input
              id="new-genre"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="New genre name"
              className="field w-48"
              type="text"
            />
            <button
              disabled={createCategoryMutation.isPending || !newCategory.trim()}
              className="btn btn-primary"
              type="submit"
            >
              {createCategoryMutation.isPending ? "Adding…" : "Add genre"}
            </button>
          </form>
        </div>

        <div className="mt-5">
          {categoriesPending ? (
            <p className="text-mute">Loading…</p>
          ) : categoriesError ? (
            <p role="alert" className="text-danger">
              Genres didn't load. Refresh to try again.
            </p>
          ) : !categories?.length ? (
            <p className="panel p-6 text-mute">No genres yet. Add one above.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => {
                const isEditing = editingCategoryId === cat._id;
                return (
                  <li key={cat._id} className="panel p-4">
                    {isEditing ? (
                      <>
                        <label htmlFor={`edit-${cat._id}`} className="sr-only">
                          Genre name
                        </label>
                        <input
                          id={`edit-${cat._id}`}
                          value={editingCategoryName}
                          onChange={(e) => setEditingCategoryName(e.target.value)}
                          className="field"
                          type="text"
                        />
                      </>
                    ) : (
                      <>
                        <p className="font-semibold">{cat.name}</p>
                        <p className="mt-0.5 text-sm text-mute">{cat.slug}</p>
                      </>
                    )}

                    <div className="mt-3 flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() =>
                              updateCategoryMutation.mutate({
                                id: cat._id,
                                name: editingCategoryName,
                              })
                            }
                            disabled={
                              updateCategoryMutation.isPending || !editingCategoryName.trim()
                            }
                            className="btn btn-primary btn-sm"
                            type="button"
                          >
                            {updateCategoryMutation.isPending ? "Saving…" : "Save"}
                          </button>
                          <button
                            onClick={() => {
                              setEditingCategoryId(null);
                              setEditingCategoryName("");
                            }}
                            className="btn btn-ghost btn-sm"
                            type="button"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setEditingCategoryId(cat._id);
                              setEditingCategoryName(cat.name);
                            }}
                            className="btn btn-ghost btn-sm"
                            type="button"
                          >
                            Rename
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete the “${cat.name}” genre?`)) {
                                deleteCategoryMutation.mutate(cat._id);
                              }
                            }}
                            disabled={deleteCategoryMutation.isPending}
                            className="btn btn-danger btn-sm"
                            type="button"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cpanel;
