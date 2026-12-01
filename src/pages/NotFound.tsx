import { Link } from "react-router-dom";
import { LogoMark } from "../components/ui";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center text-center">
      <LogoMark className="h-16 w-16" />
      <h1 className="mt-6 font-display text-5xl font-bold">404</h1>
      <p className="mt-2 text-muted">This debate doesn't exist. Yet.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/markets" className="btn-primary">Browse markets</Link>
        <Link to="/create" className="btn-ghost">Create it</Link>
      </div>
    </div>
  );
}
