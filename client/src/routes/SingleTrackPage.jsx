import { Link, useParams } from "react-router-dom";
import Cover from "../components/Cover";
import PlayButton from "../components/PlayButton";
import { ArrowLeftIcon, DownloadIcon } from "../components/Icons";
import { getDownloadUrl } from "../lib/audio";
import { hasRichContent } from "../lib/errors";
import TrackMenuActions from "../components/TrackMenuActions";
import Comments from "../components/Comments";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { format } from "timeago.js";

const fetchTrack = async (slug) => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/posts/${slug}`);
  return res.data;
};

const fetchGenres = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`);
  return res.data;
};

const SingleTrackPage = () => {
  const { slug } = useParams();

  const { isPending, error, data } = useQuery({
    queryKey: ["track", slug],
    queryFn: () => fetchTrack(slug),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchGenres,
  });

  const pageTitle = data ? `${data.title} | Israelite Music` : "Israelite Music";
  const pageDescription = data?.desc
    ? data.desc
    : "Israelite Music track and release from the community.";
  const pageUrl = data
    ? `https://israelitemusic.com.ng/${data.slug}`
    : "https://israelitemusic.com.ng";
  const pageImage = data?.img
    ? `https://ik.imagekit.io/cu7rwsp4u/${data.img.replace(/^\/+/, "")}`
    : "https://israelitemusic.com.ng/israelkehli_logo.png";

  useEffect(() => {
    if (!data) return;

    document.title = pageTitle;

    const setMetaByName = (name, content) => {
      let tag = document.head.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    const setMetaByProperty = (property, content) => {
      let tag = document.head.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);

    setMetaByName("description", pageDescription);
    setMetaByProperty("og:type", "article");
    setMetaByProperty("og:title", pageTitle);
    setMetaByProperty("og:description", pageDescription);
    setMetaByProperty("og:url", pageUrl);
    setMetaByProperty("og:image", pageImage);
    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:title", pageTitle);
    setMetaByName("twitter:description", pageDescription);
    setMetaByName("twitter:image", pageImage);
  }, [data, pageDescription, pageImage, pageTitle, pageUrl]);

  if (isPending) {
    return (
      <div className="py-12" aria-busy="true">
        <div className="grid gap-8 md:grid-cols-[320px_1fr] md:gap-12">
          <div className="skeleton-shimmer aspect-square w-full max-w-xs rounded-2xl" />
          <div className="space-y-4 self-end">
            <div className="skeleton-shimmer h-6 w-24 rounded-full" />
            <div className="skeleton-shimmer h-14 w-3/4 rounded-lg" />
            <div className="skeleton-shimmer h-5 w-1/2 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    const notFound = error.response?.status === 404;
    return (
      <div className="py-24 text-center">
        <h1 className="text-4xl font-extrabold">
          {notFound ? "We can't find that song" : "This page didn't load"}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-mute">
          {notFound
            ? "It may have been renamed or removed."
            : "Check your connection and try again."}
        </p>
        <Link to="/tracks" className="btn btn-primary mt-6">
          Browse all music
        </Link>
      </div>
    );
  }
  if (!data) return null;

  return (
    <article className="py-8 md:py-12">
      <Link
        to="/tracks"
        className="inline-flex items-center gap-2 text-sm font-medium text-mute transition hover:text-ink"
      >
        <ArrowLeftIcon />
        All music
      </Link>

      <header className="mt-6 grid min-w-0 gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-end md:gap-12">
        <Cover
          track={data}
          w="720"
          className="aspect-square w-full max-w-xs rounded-2xl shadow-sleeve md:max-w-none"
        />
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mute">
            <Link to={`/tracks?cat=${data.category}`} className="chip capitalize">
              {data.category}
            </Link>
            <span>{format(data.createdAt)}</span>
          </div>
          <h1 className="overflow-wrap-anywhere text-4xl font-extrabold leading-[1.02] md:text-6xl">
            {data.title}
          </h1>
          {data.desc && (
            <p className="max-w-xl font-serif text-lg leading-8 text-mute">{data.desc}</p>
          )}
          {data.audio && (
            <div className="flex flex-wrap items-center gap-3">
              <PlayButton track={data} label />
              <a
                href={getDownloadUrl(data.audio)}
                download={data.audioName || true}
                className="btn btn-ghost px-6 py-3.5 text-base"
              >
                <DownloadIcon />
                Download
              </a>
            </div>
          )}
          <TrackMenuActions track={data} />
        </div>
      </header>

      <div className="mt-14 grid min-w-0 gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          {hasRichContent(data.content) && (
            <section aria-labelledby="notes-heading">
              <h2 id="notes-heading" className="mb-6 text-2xl font-bold">
                Lyrics and notes
              </h2>
              <div
                className="track-content"
                dangerouslySetInnerHTML={{ __html: data.content }}
              />
            </section>
          )}
          <Comments trackId={data._id} />
        </div>

        <aside className="h-max min-w-0 lg:sticky lg:top-24">
          <h2 className="mb-3 font-display text-base font-semibold">Genres</h2>
          <nav aria-label="Genres" className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
            <Link className="chip" to="/tracks">
              All
            </Link>
            {(Array.isArray(categories) && categories.length
              ? categories
              : ["gospel", "worship", "praise", "afrobeat", "inspirational"].map((slug) => ({
                  _id: slug,
                  slug,
                  name: slug.charAt(0).toUpperCase() + slug.slice(1),
                }))
            ).map((cat) => (
              <Link key={cat._id} className="chip" to={`/tracks?cat=${cat.slug}`}>
                {cat.name}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </article>
  );
};

export default SingleTrackPage;
