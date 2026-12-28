import { Scissors } from "lucide-react";

/** Dashed line with a pair of scissors, drawn on the edge between two sections. */
export default function CutLine() {
  return (
    <div aria-hidden="true" className="relative z-10 h-0 border-t-3 border-dashed border-ink">
      <Scissors className="absolute left-[5%] -top-[1.2rem] box-content size-7 bg-paper px-2 py-1 text-ink" />
    </div>
  );
}
