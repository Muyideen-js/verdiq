import { Link } from "react-router-dom";
import { LogoMark } from "../components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <LogoMark className="h-14 w-14" />
      <h1 className="mt-6 text-5xl font-bold tracking-tight">404</h1>
      <p className="mt-2 text-ink/70">This debate doesn't exist. Yet.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/markets" className="rounded-[12px] bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
          Browse markets
        </Link>
        <Link to="/proposals?create=1" className="rounded-[12px] border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold hover:bg-white/[0.08]">
          Start it
        </Link>
      </div>
    </div>
  );
}
