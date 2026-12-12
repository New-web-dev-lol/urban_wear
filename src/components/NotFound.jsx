import { Link } from "react-router";
import { ArrowLeft, Footprints } from "lucide-react";

function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-stone-50 px-5 py-20 text-gray-900">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-[#A5AD91]/20 text-[#73766C]">
            <Footprints size={38} strokeWidth={1.5} />
          </div>
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#73766C]">
          Lost your way?
        </p>

        <h1 className="mt-4 text-8xl font-bold tracking-tight md:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-semibold md:text-3xl">
          Looks like you've taken a wrong turn.
        </h2>

        <p className="mx-auto mt-4 max-w-lg leading-7 text-gray-600">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on the right track.
        </p>

        <Link
          to="/"
          className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#222321] px-8 py-4 font-semibold text-white transition hover:bg-[#73766C]"
        >
          <ArrowLeft size={18} /> Back to UrbanWear
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
