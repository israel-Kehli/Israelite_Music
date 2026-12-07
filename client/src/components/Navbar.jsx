import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SignedIn, SignedOut, SignOutButton, UserButton, useUser } from "@clerk/clerk-react";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./Icons";

const publicLinks = [
  { to: "/tracks", label: "All music" },
  { to: "/tracks?sort=trending", label: "Trending" },
  { to: "/tracks?sort=popular", label: "Most played" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user } = useUser();
  const isAdmin = user?.publicMetadata?.role === "admin";
  const current = location.pathname + location.search;

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const linkClass = (to) =>
    `text-sm font-medium transition-colors hover:text-ink ${
      current === to ? "text-ink" : "text-mute"
    }`;

  const brand = (
    <Link to="/" className="flex items-center gap-3" aria-label="Israelite Music home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D0F1A] ring-1 ring-line">
        <img src="/logo.png" alt="" className="h-8 w-8 object-contain" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink">Israelite Music</span>
    </Link>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
          {brand}

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {publicLinks.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass(l.to)}>
                {l.label}
              </Link>
            ))}
            <SignedIn>
              {isAdmin && (
                <Link to="/cpanel" className={linkClass("/cpanel")}>
                  Studio
                </Link>
              )}
            </SignedIn>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <SignedIn>
              {isAdmin && (
                <Link to="/write" className="btn btn-primary">
                  Upload music
                </Link>
              )}
              <UserButton />
            </SignedIn>
            <SignedOut>
              <Link to="/login" className="btn btn-ghost">
                Sign in
              </Link>
            </SignedOut>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            type="button"
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {/* Mobile menu: `invisible` when closed so its links leave the tab order. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[60] flex flex-col bg-canvas px-4 py-4 transition-opacity duration-200 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-12 items-center justify-between">
          {brand}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            type="button"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
          {[{ to: "/", label: "Home" }, ...publicLinks].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="border-b border-line py-4 font-display text-3xl font-semibold tracking-tight text-ink"
            >
              {l.label}
            </Link>
          ))}
          <SignedIn>
            {isAdmin && (
              <>
                <Link
                  to="/cpanel"
                  className="border-b border-line py-4 font-display text-3xl font-semibold tracking-tight text-ink"
                >
                  Studio
                </Link>
                <Link
                  to="/write"
                  className="border-b border-line py-4 font-display text-3xl font-semibold tracking-tight text-ink"
                >
                  Upload music
                </Link>
              </>
            )}
          </SignedIn>
        </nav>

        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <SignedIn>
            <div className="flex min-w-0 items-center gap-3">
              <UserButton />
              <span className="truncate text-sm text-mute">
                {user?.username || user?.primaryEmailAddress?.emailAddress}
              </span>
            </div>
            <SignOutButton>
              <button type="button" className="btn btn-ghost btn-sm">
                Sign out
              </button>
            </SignOutButton>
          </SignedIn>
          <SignedOut>
            <Link to="/login" className="btn btn-primary flex-1">
              Sign in
            </Link>
          </SignedOut>
          <ThemeToggle />
        </div>
      </div>
    </>
  );
};

export default Navbar;
