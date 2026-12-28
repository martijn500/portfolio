import { ArrowRight } from "lucide-react";

export default function CasePeriod({ start, end }: { start: string; end: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
      {start}
      <ArrowRight className="size-3.5" aria-hidden="true" />
      {end}
    </span>
  );
}
