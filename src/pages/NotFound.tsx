import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found — Chaymae Bella Mkadem" path="/404" />
      <main className="grid min-h-screen place-items-center px-6">
        <div className="text-center">
          <p className="font-display text-[7rem] font-extrabold leading-none text-transparent sm:text-[10rem]">
            <span className="bg-gradient-to-br from-brand-600 to-sky-400 bg-clip-text">
              404
            </span>
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-brand-900 dark:text-white">
            This page took a wrong turn
          </h1>
          <p className="mx-auto mt-3 max-w-md text-brand-600/90 dark:text-sky-100/70">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button as="a" href="/" size="lg">
              <Home className="h-5 w-5" aria-hidden />
              Back to home
            </Button>
            <Link to="/">
              <Button variant="outline" size="lg">
                <ArrowLeft className="h-5 w-5" aria-hidden />
                Go back
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
