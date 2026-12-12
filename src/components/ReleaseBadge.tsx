import { clsx } from "clsx";

interface ReleaseBadgeProps {
  type: "maintained" | "eol_planned" | "eol";
}

export function ReleaseBadge({ type }: ReleaseBadgeProps) {
  return (
    <div
      className={clsx(
        "rounded-full px-2 py-0.5 inline-block text-sm font-medium",
        type === "maintained"
          ? "bg-emerald-300/20 text-emerald-800"
          : type === "eol_planned"
            ? "bg-[#fb6a2229] text-[#923b0f]"
            : "bg-red-100 text-red-800",
      )}
    >
      {type === "maintained"
        ? "Maintained"
        : type === "eol_planned"
          ? "EOL planned"
          : "End of Life"}
    </div>
  );
}
