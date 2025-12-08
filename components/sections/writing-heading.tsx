"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { useFadeUp } from "@/lib/animations";

export default function WritingHeading({ title }: { title: string }) {
  const fadeUp = useFadeUp();

  return (
    <motion.div
      {...fadeUp}
      className="pt-10 md:pt-14 lg:pt-20 mb-6 flex items-center gap-3 mx-auto max-w-6xl px-5 md:px-8 lg:px-12"
    >
      <FileText className="h-6 w-6" aria-hidden="true" />
      <h3
        id="writing-heading"
        className="text-2xl md:text-3xl font-semibold [font-family:var(--font-merriweather)]"
      >
        {title}
      </h3>
    </motion.div>
  );
}
