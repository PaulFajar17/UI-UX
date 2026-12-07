"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, Landmark, Lightbulb, Mic, Smartphone, Sparkles } from "lucide-react";
import type { ScreenGroup } from "@/lib/data";
import { ScreenDeck } from "./ScreenDeck";

// Ikon tab dipilih dari id kelompok layar (lihat lengangGroups dan konsepinGroups).
const icons = {
  awal: Sparkles,
  wisatawan: Smartphone,
  pemda: Landmark,
  mulai: Sparkles,
  referensi: Bookmark,
  konsep: Lightbulb,
  revisi: Mic,
} as const;

/** Galeri layar dengan tab kelompok alur; tiap kelompok ditampilkan sebagai tumpukan kartu. */
export function ScreenGallery({ groups, activeColor, id }: { groups: ScreenGroup[]; activeColor: string; id: string }) {
  const [groupId, setGroupId] = useState(groups[0].id);
  const group = groups.find((g) => g.id === groupId)!;

  return (
    <div>
      <div className="mb-6 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="inline-flex rounded-full border-2 border-ink bg-paper p-1" role="tablist" aria-label="Pilih kelompok layar">
          {groups.map((g) => {
            const Icon = icons[g.id as keyof typeof icons] ?? Smartphone;
            const on = g.id === groupId;
            return (
              <button
                key={g.id}
                role="tab"
                aria-selected={on}
                onClick={() => setGroupId(g.id)}
                className={`relative flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 sm:px-5 py-2 text-sm font-semibold transition-colors ${on ? "text-cream" : "text-ink hover:bg-ink/5"}`}
              >
                {on && (
                  <motion.span
                    layoutId={`${id}-tab`}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: activeColor }}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={16} className="relative" />
                <span className="relative">{g.label}</span>
                <span className="relative text-xs opacity-70">{g.screens.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ScreenDeck key={group.id} group={group} />
    </div>
  );
}
