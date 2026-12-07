import { useAuth, useUser } from "@clerk/clerk-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import Upload from "../components/Upload";
import AudioPlayer from "../components/AudioPlayer";
import Notice from "../components/Notice";
import ProgressBar from "../components/ProgressBar";
import Image from "../components/Image";
import { getErrorMessage } from "../lib/errors";

const fetchTrackById = async (id) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts/id/${id}`);
  return res.data;
};

const fetchGenres = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
  return res.data;
};

const EditTrack = () => {
  const { id } = useParams();
  const { isLoaded, isSignedIn, user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("general");
  const [desc, setDesc] = useState("");
  const [value, setValue] = useState("");
  const [imgPath, setImgPath] = useState("");
  const [audio, setAudio] = useState({ url: "", name: "" });
  const [progress, setProgress] = useState(0);

  const { isPending, error, data } = useQuery({
    queryKey: ["trackById", id],
    queryFn: () => fetchTrackById(id),
    enabled: !!id && isAdmin,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchGenres,
  });

  useEffect(() => {
    if (!data) return;
    setTitle(data.title || "");
    setCategory(data.category || "general");
    setDesc(data.desc || "");
    setValue(data.content || "");
    setImgPath(data.img || "");
    setAudio({ url: data.audio || "", name: data.audioName || "" });
  }, [data]);

  const categoryOptions = useMemo(() => {
    if (Array.isArray(categories) && categories.length) {
      return categories.map((c) => ({
        value: c.slug,
        label: c.name,
      }));
    }
    return [
      { value: "general", label: "General" },
      { value: "gospel", label: "Gospel" },
      { value: "worship", label: "Worship" },
      { value: "praise", label: "Praise" },
      { value: "afrobeat", label: "Afrobeat" },
      { value: "inspirational", label: "Inspirational" },
    ];
  }, [categories]);

  const mutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return axios.put(
        `${import.meta.env.VITE_API_URL}/posts/${id}`,
        {
          img: imgPath || "",
          title,
          category,
          desc,
          content: value,
          audio: audio.url || "",
          audioName: audio.name || "",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: (res) => {
      toast.success("Changes saved");
      navigate(`/${res.data.slug}`);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Couldn't save your changes."));
    },
  });

  if (!isLoaded) {
    return <p className="py-24 text-center text-mute">Loading…</p>;
  }

  if (!isSignedIn) {
    return <Notice title="Sign in to edit" to="/login" action="Sign in" />;
  }

  if (!isAdmin) {
    return <Notice title="Admins only" text="Your account can't edit tracks." to="/" action="Back home" />;
  }

  if (isPending) return <p className="py-24 text-center text-mute">Loading…</p>;
  if (error) {
    return (
      <Notice title="We couldn't load this track" text={getErrorMessage(error)} to="/cpanel" action="Back to studio" />
    );
  }
  if (!data) return <Notice title="Track not found" to="/cpanel" action="Back to studio" />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required.");
      return;
    }
    if (!audio.url && (!value || !value.replace(/<[^>]*>/g, "").trim())) {
      toast.error("Add audio or some content.");
      return;
    }
    mutation.mutate();
  };

  const uploading = 0 < progress && progress < 100;

  return (
    <div className="mx-auto max-w-3xl py-10 md:py-14">
      <h1 className="text-4xl font-extrabold md:text-5xl">Edit track</h1>

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-8">
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-semibold">
            Title
          </label>
          <input
            id="title"
            className="field text-lg"
            type="text"
            placeholder="Song title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-semibold">
              Genre
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="field"
            >
              {categoryOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="sr-only">Files</legend>
          <div className="panel flex flex-col gap-4 p-5">
            <h2 className="font-display text-base font-semibold">Audio file</h2>
            <div className="flex flex-wrap items-center gap-3">
              <Upload
                type="audio"
                folder="/audio"
                setProgress={setProgress}
                setData={(res) => setAudio({ url: res.url, name: res.name })}
              >
                <button type="button" className="btn btn-ghost">
                  {audio.url ? "Replace audio" : "Choose audio file"}
                </button>
              </Upload>
              {audio.url && (
                <button
                  type="button"
                  onClick={() => setAudio({ url: "", name: "" })}
                  className="btn btn-danger"
                >
                  Remove audio
                </button>
              )}
            </div>
            {audio.url && <AudioPlayer src={audio.url} name={audio.name} showDownload={false} />}
          </div>

          <div className="panel flex flex-col gap-4 p-5">
            <h2 className="font-display text-base font-semibold">Cover art</h2>
            <Upload
              type="image"
              setProgress={setProgress}
              setData={(res) => setImgPath(res.filePath)}
            >
              <button type="button" className="btn btn-ghost">
                {imgPath ? "Change cover" : "Choose cover image"}
              </button>
            </Upload>
            {imgPath && (
              <Image
                src={imgPath}
                alt="Cover preview"
                className="aspect-square w-32 rounded-lg object-cover"
                w="256"
                h="256"
              />
            )}
          </div>
        </fieldset>

        <div>
          <label htmlFor="desc" className="mb-2 block text-sm font-semibold">
            Short description
          </label>
          <textarea
            id="desc"
            className="field min-h-24"
            placeholder="One or two sentences about the song"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold">Lyrics and notes</span>
          <ReactQuill
            theme="snow"
            className="overflow-hidden rounded-lg border border-line bg-surface"
            value={value}
            onChange={setValue}
            readOnly={uploading}
          />
        </div>

        <ProgressBar value={progress} />

        <div className="flex flex-wrap gap-3">
          <button
            disabled={mutation.isPending || uploading}
            className="btn btn-primary px-6 py-3.5 text-base"
          >
            {mutation.isPending ? "Saving…" : "Save changes"}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-ghost px-6 py-3.5 text-base"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTrack;
