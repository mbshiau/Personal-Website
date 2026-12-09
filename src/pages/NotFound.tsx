import { Link } from "react-router";
import { useTitle } from "../components/ui";

export function NotFound() {
  useTitle("Not found");
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-bold tracking-widest text-accent">404</p>
      <h1 className="mt-2 text-4xl font-black tracking-tight">This track isn't available.</h1>
      <p className="mt-3 text-muted">It might have been moved, or it was never released.</p>
      <Link to="/" className="mt-8 rounded-full bg-white px-6 py-3 font-bold text-black transition hover:scale-[1.03]">
        Back home
      </Link>
    </div>
  );
}
