import { Zap } from "lucide-react";

export default function RateLimitDialog() {
  return (
    <div className="flex items-center gap-3 w-full max-w-200 mx-auto backdrop-blur-xl bg-theme-light/10 p-7 rounded-xl border border-theme-primary">
      <span className="bg-theme-primary/40 p-3 rounded-full">
        <Zap size={35} />
      </span>
      <div>
        <h1 className="font-semibold text-lg mb-1">Rate Limit Reached</h1>
        <p className="text-sm">
          You've made too many requests in a short period. Please wait a moment.
        </p>
        <p className="text-sm text-secondary">
          Try again in a few seconds for the best experience.
        </p>
      </div>
    </div>
  );
}
