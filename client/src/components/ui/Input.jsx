import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "../../utils/format";

export default function Input({ label, error, className, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <label className="block w-full">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-zinc-400">{label}</span>
      )}
      <div className="relative">
        <input
          type={isPassword && visible ? "text" : type}
          className={cn(
            "w-full rounded-xl border border-white/8 bg-white/5 px-4 py-3 text-zinc-100 placeholder:text-zinc-600 transition focus:border-cyan-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-500/20",
            isPassword && "pr-11",
            error && "border-red-500/50",
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-500 transition hover:text-zinc-200"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </label>
  );
}
