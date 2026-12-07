import Hero from "../components/Hero";
import GenreChips from "../components/GenreChips";
import Search from "../components/Search";
import FeaturedTracks from "../components/FeaturedTracks";
import TrackGrid from "../components/TrackGrid";

const Homepage = () => (
  <>
    <Hero />

    <section aria-label="Find music" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
      <GenreChips className="md:flex-1" />
      <Search className="w-full md:w-72" />
    </section>

    <FeaturedTracks />

    <div className="mt-20">
      <TrackGrid />
    </div>

    <section className="mt-24 grid items-center gap-8 rounded-3xl bg-[#0D0F1A] p-8 text-[#F4F0E6] md:grid-cols-[auto_1fr] md:gap-12 md:p-12">
      <img src="/logo.png" alt="Israelite Records" className="mx-auto h-36 w-36 object-contain md:h-48 md:w-48" />
      <div>
        <h2 className="text-3xl font-bold md:text-4xl">Made by Israel Kehli</h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-[#A0A5B8]">
          Israel is a gospel singer and music minister who also produces and engineers sound.
          Songs here are free to stream and download.
        </p>
        <a
          href="mailto:praiseim010@gmail.com"
          className="btn btn-primary mt-6 px-6 py-3.5 text-base"
        >
          Email Israel about production
        </a>
      </div>
    </section>
  </>
);

export default Homepage;
