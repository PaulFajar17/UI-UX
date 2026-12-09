"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, MousePointer2 } from "lucide-react";
import { members } from "@/lib/data";

const words = ["Kami", "merancang", "pengalaman", "digital", "yang", "jelas", "dan", "inklusif."];
const strip = ["Riset Pengguna", "Wireframe", "UI Design", "Prototyping", "Usability Test", "Figma", "Design System"];

type Motion = { scrollY: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number>; still: boolean };

/**
 * Satu lapisan parallax.
 * speed: seberapa cepat lapisan naik saat halaman di-scroll (0 = ikut halaman, makin besar makin "dekat").
 * depth: seberapa jauh lapisan bergeser mengikuti kursor (px).
 */
function Layer({
  m,
  speed,
  depth,
  className,
  children,
}: {
  m: Motion;
  speed: number;
  depth: number;
  className: string;
  children: ReactNode;
}) {
  const x = useTransform(() => m.mx.get() * depth);
  const y = useTransform(() => -m.scrollY.get() * speed + m.my.get() * depth);
  return (
    <motion.div aria-hidden className={`pointer-events-none absolute ${className}`} style={m.still ? undefined : { x, y }}>
      {children}
    </motion.div>
  );
}

/** Melayang pelan naik-turun, supaya lapisan tetap hidup saat tidak di-scroll. */
function Float({ children, delay = 0, still }: { children: ReactNode; delay?: number; still: boolean }) {
  return (
    <motion.div
      animate={still ? undefined : { y: [0, -10, 0], rotate: [0, 1.5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function Phone({ src, tilt }: { src: string; tilt: number }) {
  return (
    <div
      className="w-[150px] h-[312px] rounded-[30px] border-2 border-ink bg-ink p-1.5 shadow-[6px_6px_0_0_var(--color-ink)]"
      style={{ rotate: `${tilt}deg` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="w-full h-full object-cover object-top rounded-[24px] bg-paper" />
    </div>
  );
}

/** Kursor kolaborator ala Figma multiplayer. */
function Cursor({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex items-start">
      <MousePointer2 size={22} strokeWidth={2.2} className="text-ink -rotate-12" style={{ fill: color }} />
      <span
        className="mt-4 -ml-1 rounded-full rounded-tl-sm border-2 border-ink px-2.5 py-0.5 text-xs font-bold text-ink shadow-[2px_2px_0_0_var(--color-ink)]"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 70, damping: 18 });
  const my = useSpring(py, { stiffness: 70, damping: 18 });
  const m: Motion = { scrollY, mx, my, still: !!reduce };

  // teks utama turun pelan & memudar saat di-scroll, kesan lapisan paling belakang
  const textY = useTransform(scrollY, [0, 600], [0, 140]);
  const textOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const first = (n: string) => n.split(" ")[0];
  const [nabigh, nazwa, paul, yemima] = members;

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative isolate pt-36 md:pt-44 pb-16 overflow-clip"
    >
      {/* ---------- lapisan jauh: kerangka wireframe & bintang ---------- */}
      <Layer m={m} speed={0.1} depth={-10} className="hidden lg:block left-[6%] bottom-[120px] -z-10">
        <div className="w-[190px] rounded-2xl border-2 border-dashed border-ink/30 p-3 -rotate-6">
          <div className="h-16 rounded-lg bg-ink/10" />
          <div className="mt-2 h-2 w-3/4 rounded bg-ink/15" />
          <div className="mt-1.5 h-2 w-1/2 rounded bg-ink/15" />
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <div className="h-8 rounded bg-ink/10" />
            <div className="h-8 rounded bg-ink/10" />
            <div className="h-8 rounded bg-ink/10" />
          </div>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-ink/40">Lo-fi · W04</p>
        </div>
      </Layer>
      <Layer m={m} speed={0.12} depth={-8} className="hidden md:block right-[9%] bottom-[150px] -z-10">
        <div className="w-[150px] rounded-2xl border-2 border-dashed border-ink/30 p-3 rotate-6">
          <div className="flex gap-2">
            <div className="h-8 w-8 rounded-full bg-ink/10" />
            <div className="flex-1">
              <div className="h-2 rounded bg-ink/15" />
              <div className="mt-1.5 h-2 w-2/3 rounded bg-ink/15" />
            </div>
          </div>
          <div className="mt-3 h-6 rounded-full bg-ink/10" />
        </div>
      </Layer>
      {[
        "left-[12%] top-[150px] text-sun text-3xl",
        "right-[24%] top-[120px] text-coral text-xl",
        "left-[38%] bottom-[110px] text-mint text-2xl",
        "right-[6%] top-[46%] text-lilac text-2xl",
      ].map((c, i) => (
        <Layer key={c} m={m} speed={0.15 + i * 0.04} depth={-12 + i * 3} className={`${c} -z-10`}>
          <motion.span
            className="block font-display"
            animate={reduce ? undefined : { rotate: [0, 180, 360], scale: [1, 1.25, 1] }}
            transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
          >
            ✦
          </motion.span>
        </Layer>
      ))}

      {/* ---------- lapisan tengah: layar hasil karya ---------- */}
      <Layer m={m} speed={0.3} depth={18} className="hidden xl:block left-[3%] top-[150px] -z-10">
        <Float still={!!reduce}>
          <Phone src="/konsepin/04-beranda.jpg" tilt={-9} />
        </Float>
      </Layer>
      <Layer m={m} speed={0.38} depth={22} className="hidden xl:block right-[3%] top-[230px] -z-10">
        <Float still={!!reduce} delay={1.2}>
          <Phone src="/lengang/01-beranda.jpg" tilt={8} />
        </Float>
      </Layer>

      {/* ---------- lapisan dekat: catatan riset, palet, komponen ---------- */}
      <Layer m={m} speed={0.55} depth={32} className="hidden lg:block left-[12%] xl:left-[16%] top-[88px]">
        <Float still={!!reduce} delay={0.4}>
          <div className="w-[150px] -rotate-6 bg-sun border-2 border-ink p-3 shadow-[4px_4px_0_0_var(--color-ink)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-ink/60">How might we</p>
            <p className="mt-1 font-display text-sm font-bold leading-tight text-ink">…membuat produk yang jelas untuk semua orang?</p>
          </div>
        </Float>
      </Layer>
      <Layer m={m} speed={0.6} depth={36} className="hidden lg:block right-[11%] xl:right-[16%] top-[96px]">
        <Float still={!!reduce} delay={0.8}>
          <div className="rotate-6 card-soft !rounded-2xl p-3 !shadow-[4px_4px_0_0_var(--color-ink)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">Color styles</p>
            <div className="mt-2 flex gap-1.5">
              {["#ff6b57", "#ffc23d", "#22c3a4", "#8b77ff", "#231b3a"].map((c) => (
                <span key={c} className="h-7 w-7 rounded-full border-2 border-ink" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </Float>
      </Layer>
      <Layer m={m} speed={0.7} depth={40} className="hidden lg:block left-[10%] xl:left-[15%] bottom-[150px]">
        <Float still={!!reduce} delay={1.6}>
          <div className="rotate-3 card-soft !rounded-2xl p-3 !shadow-[4px_4px_0_0_var(--color-ink)]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-ink-soft">◇ Button / Primary</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="rounded-full border-2 border-ink bg-coral px-3 py-1 text-xs font-bold text-paper">Mulai</span>
              <span className="relative h-5 w-9 rounded-full border-2 border-ink bg-mint">
                <span className="absolute right-0.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
              </span>
            </div>
          </div>
        </Float>
      </Layer>
      <Layer m={m} speed={0.65} depth={38} className="hidden lg:block right-[11%] xl:right-[16%] bottom-[165px]">
        <Float still={!!reduce} delay={2}>
          <div className="-rotate-3 card-soft !rounded-2xl px-4 py-2.5 !shadow-[4px_4px_0_0_var(--color-ink)]">
            <p className="font-display text-3xl font-extrabold leading-none text-ink">
              Aa<span className="text-coral">.</span>
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-ink-soft">Display · 72</p>
          </div>
        </Float>
      </Layer>

      {/* ---------- kursor anggota tim, seperti sedang mendesain bareng ---------- */}
      <Layer m={m} speed={0.8} depth={46} className="left-[6%] sm:left-[8%] lg:left-[16%] xl:left-[18%] top-[96px] sm:top-[420px] md:top-[440px] z-20">
        <Float still={!!reduce} delay={0.2}>
          <Cursor name={first(nabigh.name)} color={nabigh.color} />
        </Float>
      </Layer>
      <Layer m={m} speed={0.9} depth={50} className="right-[4%] sm:right-[16%] lg:right-[12%] xl:right-[25%] top-[205px] md:top-[245px] z-20">
        <Float still={!!reduce} delay={1}>
          <Cursor name={first(paul.name)} color={paul.color} />
        </Float>
      </Layer>
      <Layer m={m} speed={0.75} depth={44} className="hidden sm:block left-[30%] lg:left-[34%] bottom-[170px] z-20">
        <Float still={!!reduce} delay={1.8}>
          <Cursor name={first(nazwa.name)} color={nazwa.color} />
        </Float>
      </Layer>
      <Layer m={m} speed={0.85} depth={48} className="hidden sm:block right-[22%] lg:right-[24%] xl:right-[32%] bottom-[170px] xl:bottom-[200px] z-20">
        <Float still={!!reduce} delay={2.6}>
          <Cursor name={first(yemima.name)} color={yemima.color} />
        </Float>
      </Layer>

      {/* ---------- konten utama ---------- */}
      <motion.div style={reduce ? undefined : { y: textY, opacity: textOpacity }} className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="chip bg-sun mb-6"
        >
          Kelompok 4 · Fakultas Teknik · Universitas Negeri Malang
        </motion.span>

        {/* judul "terseleksi" seperti layer teks di Figma */}
        <div className="relative">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.75, duration: 0.4 }}
            className="pointer-events-none absolute -inset-x-2 -inset-y-3 md:-inset-x-4 border-2 border-sky"
          >
            {["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-left-1.5 -bottom-1.5", "-right-1.5 -bottom-1.5"].map((c) => (
              <span key={c} className={`absolute ${c} h-2.5 w-2.5 border-2 border-sky bg-paper`} />
            ))}
            <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-md bg-sky px-2 py-0.5 text-[11px] font-bold text-paper whitespace-nowrap">
              H1 · Display 72
            </span>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[0.95] tracking-tight text-ink">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 + i * 0.06 }}
                className={`inline-block mr-[0.25em] ${w === "inklusif." ? "text-coral" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-lg text-ink-soft max-w-xl mx-auto"
        >
          Empat mahasiswa, satu tim. Kenali anggota kami, lalu lihat karya UI/UX yang sudah kami selesaikan di Figma.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <a href="#tim" className="btn-pop">
            Kenalan dengan tim <ArrowDown size={18} />
          </a>
          <a href="/karya" className="btn-ghost">
            Lihat karya
          </a>
        </motion.div>
      </motion.div>

      {/* pita berjalan */}
      <div className="relative z-10 mt-24 -rotate-2 border-y-2 border-ink bg-ink text-cream overflow-hidden">
        <div className="flex w-max animate-marquee py-3">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="font-display text-lg font-semibold px-6 flex items-center gap-6">
              {s} <span className="text-sun">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
