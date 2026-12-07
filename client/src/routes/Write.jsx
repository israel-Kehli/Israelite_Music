import { useAuth, useUser } from "@clerk/clerk-react";
import "react-quill-new/dist/quill.snow.css";
import ReactQuill from "react-quill-new";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Upload from "../components/Upload";
import AudioPlayer from "../components/AudioPlayer";
import Notice from "../components/Notice";
import ProgressBar from "../components/ProgressBar";
import Image from "../components/Image";
import { getErrorMessage } from "../lib/errors";

const fetchGenres = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
  return res.data;
};

const Write = () => {
  const { isLoaded, isSignedIn, user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";
  const [value, setValue] = useState("");
  const [cover, setCover] = useState("");
  const [img, setImg] = useState("");
  const [video, setVideo] = useState("");
  const [audio, setAudio] = useState(null);
  const [progress, setProgress] = useState(0);

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchGenres,
  });

  useEffect(() => {
    img && setValue((prev) => prev + `<p><img src="${img.url}"/></p>`);
  }, [img]);

  useEffect(() => {
    video &&
      setValue(
        (prev) => prev + `<p><iframe class="ql-video" src="${video.url}"/></p>`
      );
  }, [video]);

  const navigate = useNavigate();

  const { getToken } = useAuth();

  const mutation = useMutation({
    mutationFn: async (newTrack) => {
      const token = await getToken();
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/posts`,
        newTrack,
        {
          headers: {
          Authorization: `Bearer ${token}`,
          },
        }
      );
      if (typeof response.data?.slug !== "string" || !response.data.slug) {
        throw new Error("The server did not return a URL for the uploaded track.");
      }

      return response;
    },
    onSuccess: (res) => {
      toast.success("Track published");
      navigate(`/${res.data.slug}`);
    },
    onError: (error) => toast.error(getErrorMessage(error, "Track upload failed.")),
  });

  if (!isLoaded) {
    return <p className="py-24 text-center text-mute">Loading…</p>;
  }

  if (!isSignedIn) {
    return (
      <Notice title="Sign in to upload" text="Only the music admin can post songs." to="/login" action="Sign in" />
    );
  }

  if (!isAdmin) {
    return <Notice title="Admins only" text="Your account can't upload music." to="/" action="Back home" />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const data = {
      img: cover.filePath || "",
      title: formData.get("title"),
      category: formData.get("category"),
      desc: formData.get("desc"),
      content: value,
      audio: audio?.url || "",
      audioName: audio?.name || "",
    };

    if (!data.title || !data.title.trim()) {
      toast.error("Title is required.");
      return;
    }

    if (!data.audio && !data.content.replace(/<[^>]*>/g, "").trim()) {
      toast.error("Upload an audio file or add some track content.");
      return;
    }

    mutation.mutate(data);
  };

  const uploading = 0 < progress && progress < 100;

  return (
    <div className="mx-auto max-w-3xl py-10 md:py-14">
      <h1 className="text-4xl font-extrabold md:text-5xl">Upload a track</h1>
      <p className="mt-2 text-mute">Add the song, its cover art and any lyrics or notes.</p>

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
            name="title"
            required
          />
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-semibold">
              Genre
            </label>
            <select name="category" id="category" className="field">
              {Array.isArray(categories) && categories.length ? (
                categories.map((cat) => (
                  <option key={cat._id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))
              ) : (
                <>
                  <option value="general">General</option>
                  <option value="gospel">Gospel</option>
                  <option value="worship">Worship</option>
                  <option value="praise">Praise</option>
                  <option value="afrobeat">Afrobeat</option>
                  <option value="inspirational">Inspirational</option>
                </>
              )}
            </select>
          </div>
        </div>

        <fieldset className="grid gap-6 sm:grid-cols-2">
          <legend className="sr-only">Files</legend>
          <div className="panel flex flex-col gap-4 p-5">
            <div>
              <h2 className="font-display text-base font-semibold">Audio file</h2>
              <p className="mt-1 text-sm text-mute">MP3, WAV or M4A. Listeners can play and download it.</p>
            </div>
            <Upload type="audio" folder="/audio" setProgress={setProgress} setData={setAudio}>
              <button type="button" className="btn btn-ghost">
                {audio ? "Change audio" : "Choose audio file"}
              </button>
            </Upload>
            {audio && (
              <>
                <p className="truncate text-sm text-mute">{audio.name}</p>
                <AudioPlayer src={audio.url} name={audio.name} showDownload={false} />
              </>
            )}
          </div>

          <div className="panel flex flex-col gap-4 p-5">
            <div>
              <h2 className="font-display text-base font-semibold">Cover art</h2>
              <p className="mt-1 text-sm text-mute">Square images look best.</p>
            </div>
            <Upload type="image" setProgress={setProgress} setData={setCover}>
              <button type="button" className="btn btn-ghost">
                {cover ? "Change cover" : "Choose cover image"}
              </button>
            </Upload>
            {cover?.filePath && (
              <Image
                src={cover.filePath}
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
            name="desc"
            placeholder="One or two sentences about the song"
          />
        </div>

        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold">Lyrics and notes</span>
            <div className="flex gap-2">
              <Upload type="image" setProgress={setProgress} setData={setImg}>
                <button type="button" className="btn btn-ghost btn-sm">
                  Insert image
                </button>
              </Upload>
              <Upload type="video" setProgress={setProgress} setData={setVideo}>
                <button type="button" className="btn btn-ghost btn-sm">
                  Insert video
                </button>
              </Upload>
            </div>
          </div>
          <ReactQuill
            theme="snow"
            className="overflow-hidden rounded-lg border border-line bg-surface"
            value={value}
            onChange={setValue}
            readOnly={uploading}
          />
        </div>

        <ProgressBar value={progress} />

        <button
          disabled={mutation.isPending || uploading}
          className="btn btn-primary w-full px-6 py-3.5 text-base sm:w-auto sm:self-start"
        >
          {mutation.isPending ? "Publishing…" : uploading ? "Uploading file…" : "Publish track"}
        </button>
      </form>
    </div>
  );
};

export default Write;
