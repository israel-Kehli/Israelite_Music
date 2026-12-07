import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const Footer = () => {
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D0F1A] ring-1 ring-line">
              <img src="/logo.png" alt="" className="h-9 w-9 object-contain" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">Israelite Music</span>
          </div>
          <p className="mt-4 text-sm leading-6 text-mute">
            Gospel music, worship and original releases from Israel Kehli, singer, music
            minister, producer and sound engineer.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <h2 className="font-display text-base font-semibold">Music</h2>
          <Link className="text-mute transition hover:text-ink" to="/tracks">
            All music
          </Link>
          <Link className="text-mute transition hover:text-ink" to="/tracks?sort=trending">
            Trending
          </Link>
          <Link className="text-mute transition hover:text-ink" to="/tracks?sort=popular">
            Most played
          </Link>
          {isAdmin && (
            <Link className="text-mute transition hover:text-ink" to="/cpanel">
              Studio
            </Link>
          )}
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="font-display text-base font-semibold">Contact</h2>
          <p className="text-mute">Bookings, production and sound engineering.</p>
          <a
            className="font-medium text-gilt underline-offset-4 hover:underline"
            href="mailto:praiseim010@gmail.com"
          >
            praiseim010@gmail.com
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-mute md:px-8">
          © {new Date().getFullYear()} Israelite Music. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
