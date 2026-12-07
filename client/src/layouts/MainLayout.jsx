import { Link, Outlet } from "react-router-dom";
import { SignedIn, useUser } from "@clerk/clerk-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MiniPlayer from "../components/MiniPlayer";
import NotificationWatcher from "../components/NotificationWatcher";
import { PlayerProvider, usePlayer } from "../context/PlayerContext";

const Shell = () => {
  const { user } = useUser();
  const { current } = usePlayer();
  const isAdmin = user?.publicMetadata?.role === "admin";

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-onGold"
      >
        Skip to content
      </a>
      <NotificationWatcher />
      <Navbar />
      <main id="main" className="mx-auto max-w-6xl px-4 md:px-8">
        <Outlet />
      </main>
      <Footer />
      {/* Keep the footer clear of the fixed player. */}
      {current && <div className="h-28 sm:h-20" aria-hidden="true" />}
      <MiniPlayer />
      <SignedIn>
        {isAdmin && (
          <Link
            to="/write"
            className={`btn btn-primary fixed right-4 z-40 rounded-full px-5 py-3 shadow-lift md:hidden ${
              current ? "bottom-32" : "bottom-6"
            }`}
          >
            Upload music
          </Link>
        )}
      </SignedIn>
    </div>
  );
};

const MainLayout = () => (
  <PlayerProvider>
    <Shell />
  </PlayerProvider>
);

export default MainLayout;
