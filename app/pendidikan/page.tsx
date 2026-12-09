import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileText, Play, Sparkles } from "lucide-react";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScreenGallery } from "@/components/ScreenGallery";
import { Reveal } from "@/components/Reveal";
import {
  KONSEPIN,
  konsepinAI,
  konsepinColors,
  konsepinFeatures,
  konsepinGroups,
  konsepinHMW,
  konsepinProblems,
  konsepinStats,
  konsepinSteps,
  konsepinTesting,
  projects,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "KONSEPIN | Portofolio Kelompok 4",
  description:
    "Studi kasus UI/UX KONSEPIN: aplikasi mobile yang membantu mahasiswa DKV mengubah referensi menjadi konsep desain.",
};

const project = projects.find((p) => p.slug === "pendidikan")!;
const { coral: CORAL, indigo: INDIGO, ai: AI } = KONSEPIN;

const levelStyle: Record<string, string> = {
  Must: "bg-[#ffe6df]",
  Should: "bg-[#e6e4f5]",
  Could: "bg-[#fff3c4]",
};

function SectionTitle({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <Reveal className="mb-10">
      <span className="chip bg-[#ffe6df]">{kicker}</span>
      <h2 className="font-display mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-ink">{title}</h2>
      {body && <p className="mt-3 text-ink-soft text-lg max-w-2xl">{body}</p>}
    </Reveal>
  );
}

function Diagram({ src, alt, minWidth }: { src: string; alt: string; minWidth: number }) {
  return (
    <>
      <a href={src} target="_blank" rel="noopener noreferrer" className="block card-soft p-3 overflow-x-auto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full rounded-2xl" style={{ minWidth }} loading="lazy" />
      </a>
      <p className="mt-2 text-sm text-ink-soft">Klik gambar untuk melihat ukuran penuh.</p>
    </>
  );
}

export default function PendidikanPage() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <Background />
      <Navbar />

      {/* hero */}
      <section className="pt-32 md:pt-36 pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/karya" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink transition-colors">
            <ArrowLeft size={16} /> Kembali ke karya
          </Link>

          <div className="mt-6 grid lg:grid-cols-[1fr_auto] gap-10 items-end">
            <Reveal>
              <div className="flex flex-wrap gap-2">
                <span className="chip bg-sun">✓ Proyek selesai</span>
                <span className="chip">{project.kicker}</span>
              </div>
              <h1 className="font-display mt-5 text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.9]" style={{ color: CORAL }}>
                KONSEPIN
              </h1>
              <p className="mt-4 font-display text-xl md:text-2xl font-semibold text-ink max-w-3xl">{KONSEPIN.tagline}.</p>
              <p className="mt-4 text-ink-soft text-lg max-w-3xl">{project.summary}</p>
              <p className="mt-3 text-sm text-ink-soft/80 max-w-3xl italic">{KONSEPIN.fullTitle}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={KONSEPIN.proto} target="_blank" rel="noopener noreferrer" className="btn-pop">
                  <Play size={16} /> Coba prototipe
                </a>
                <a href={KONSEPIN.figmaFile} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  File Figma <ExternalLink size={16} />
                </a>
                {project.paper && (
                  <a href={project.paper} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <FileText size={16} /> Baca paper
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="hidden lg:block">
              <div className="rounded-[28px] border-2 border-ink p-4 shadow-[6px_6px_0_0_var(--color-ink)]" style={{ backgroundColor: "#faf7f2" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/konsepin/maskot.jpg" alt="Maskot KONSEPIN: Koko, Kotak, Bunga, dan Kilau, serta logo konsepin" className="w-[420px] rounded-2xl" />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {konsepinStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="card-soft p-5 h-full">
                  <p className="font-display text-3xl md:text-4xl font-extrabold" style={{ color: INDIGO }}>{s.value}</p>
                  <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* masalah */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Masalah"
            title="Referensi banyak, konsep tetap macet"
            body="Mahasiswa DKV kesulitan mengubah referensi menjadi konsep desain. Dari wawancara dengan empat mahasiswa, muncul empat pola:"
          />
          <div className="grid sm:grid-cols-2 gap-5">
            {konsepinProblems.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="card-soft p-6 h-full flex gap-4">
                  <span className="font-display text-3xl font-extrabold shrink-0" style={{ color: CORAL }}>0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-ink-soft">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="rounded-[28px] border-2 border-ink p-6 md:p-8 text-cream shadow-[6px_6px_0_0_var(--color-ink)]" style={{ backgroundColor: INDIGO }}>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#ffd23f]">How Might We</p>
              <ol className="mt-4 grid md:grid-cols-3 gap-5">
                {konsepinHMW.map((h, i) => (
                  <li key={h} className="flex gap-3">
                    <span className="font-display text-2xl font-extrabold text-[#ffd23f]">{i + 1}</span>
                    <span className="text-cream/90">{h}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* galeri */}
      <section id="layar" className="py-16 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Desain"
            title="22 layar dari Figma"
            body="Dikelompokkan mengikuti tahap pengerjaan tugas: mulai, referensi, konsep, lalu revisi dan final. Layar panjang bisa digulir di dalam bingkai HP. Geser kartu untuk pindah layar, atau coba langsung prototipe interaktifnya."
          />
          <Reveal>
            <ScreenGallery groups={konsepinGroups} activeColor={INDIGO} id="konsepin" />
          </Reveal>
        </div>
      </section>

      {/* AI */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="AI sebagai asisten"
            title="AI membantu berpikir, bukan membuat desain"
            body="KONSEPIN tidak menghasilkan gambar atau desain, karena orisinalitas karya penting bagi mahasiswa DKV. Semua fitur AI ditandai ikon sparkles dan warna ungu, bersifat opsional, dan hasilnya selalu bisa diedit atau ditolak."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {konsepinAI.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="card-soft p-6 h-full flex flex-col">
                  <span className="w-11 h-11 rounded-2xl border-2 border-ink flex items-center justify-center" style={{ backgroundColor: "#efeaff" }}>
                    <Sparkles size={20} style={{ color: AI }} />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold text-ink">{m.name}</h3>
                  <p className="mt-2 text-sm text-ink-soft flex-1">{m.body}</p>
                  <p className="mt-4 rounded-2xl border border-ink/10 p-3 text-xs text-ink" style={{ backgroundColor: "#efeaff" }}>{m.example}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* fitur */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Fitur"
            title="11 fitur, diprioritaskan dengan MoSCoW"
            body="Generator desain atau gambar AI sengaja tidak dibuat, untuk menjaga orisinalitas dan kesederhanaan."
          />
          <Reveal className="flex flex-wrap gap-3">
            {konsepinFeatures.map((f, i) => (
              <span
                key={f.name}
                className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-semibold text-ink shadow-[3px_3px_0_0_var(--color-ink)] ${levelStyle[f.level]}`}
                style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
              >
                {f.name}
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink/60">{f.level}</span>
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* wireframe */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Wireframe"
            title="Dari abu-abu ke warna"
            body="Lima layar kunci dibuat dulu sebagai wireframe low-fidelity untuk menetapkan susunan informasi: Beranda, Referensi, Papan Konsep, Bandingkan Sketsa, dan Hasil Transkrip. Bagian yang melibatkan AI ditandai garis putus-putus."
          />
          <Reveal>
            <Diagram src="/konsepin/wireframe.jpg" alt="Wireframe low-fidelity lima layar kunci KONSEPIN" minWidth={900} />
          </Reveal>
        </div>
      </section>

      {/* design system */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Design system"
            title="Coral, indigo, dan ungu khusus AI"
            body="Seluruh layar memakai variabel warna, gaya teks Plus Jakarta Sans, dan komponen ber-variant yang sama di Figma."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {konsepinColors.map((c, i) => (
              <Reveal key={c.hex} delay={i * 0.05}>
                <div className="card-soft overflow-hidden h-full">
                  <div className="h-24 border-b-2 border-ink flex items-end p-3" style={{ backgroundColor: c.hex }}>
                    <span className={`font-display text-sm font-bold ${c.dark ? "text-white" : "text-ink"}`}>{c.hex}</span>
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-bold text-ink">{c.name}</p>
                    <p className="mt-1 text-xs text-ink-soft">{c.use}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Diagram src="/konsepin/komponen-button.jpg" alt="Komponen Button, Chip, dan Badge KONSEPIN" minWidth={760} />
          </Reveal>
        </div>
      </section>

      {/* sitemap + user flow */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle
            kicker="Struktur"
            title="Sitemap dan user flow"
            body="Lima cabang utama: Autentikasi, Beranda, Referensi, Portofolio, dan Profil. User flow hanya memakai Start, End, Page, Decision, dan Interaction; setiap cabang “Tidak” punya panah kembali ke langkah sebelumnya."
          />
          <div className="grid lg:grid-cols-2 gap-8">
            <Reveal className="min-w-0">
              <h3 className="font-display mb-3 text-xl font-bold text-ink">Sitemap</h3>
              <Diagram src="/konsepin/sitemap.jpg" alt="Sitemap KONSEPIN" minWidth={520} />
            </Reveal>
            <Reveal delay={0.08} className="min-w-0">
              <h3 className="font-display mb-3 text-xl font-bold text-ink">User flow</h3>
              <Diagram src="/konsepin/user-flow.jpg" alt="User flow alur utama KONSEPIN" minWidth={520} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* testing */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle kicker="Usability testing" title="Semua tugas selesai, satu catatan jujur" body={konsepinTesting.intro} />
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 items-start">
            <Reveal>
              <div className="card-soft p-6">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">Skenario tugas</p>
                <ol className="mt-4 flex flex-col gap-3">
                  {konsepinTesting.tasks.map((t, i) => (
                    <li key={t} className="flex gap-3">
                      <span className="shrink-0 w-7 h-7 rounded-full border-2 border-ink flex items-center justify-center font-display text-sm font-bold" style={{ backgroundColor: "#ffe6df" }}>{i + 1}</span>
                      <span className="text-ink">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-3 gap-4">
                {konsepinTesting.results.map((r, i) => (
                  <Reveal key={r.label} delay={i * 0.06}>
                    <div className="card-soft p-4 h-full">
                      <p className="font-display text-3xl md:text-4xl font-extrabold" style={{ color: CORAL }}>{r.value}</p>
                      <p className="mt-1 text-sm font-bold text-ink">{r.label}</p>
                      <p className="mt-1 text-xs text-ink-soft">{r.note}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.1}>
                <div className="rounded-[28px] border-2 border-ink p-5" style={{ backgroundColor: "#fff3c4" }}>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink/70">Catatan tentang SUS</p>
                  <p className="mt-2 text-ink">{konsepinTesting.caveat}</p>
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="card-soft p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-ink-soft">Iterasi</p>
                  <p className="mt-2 text-ink">{konsepinTesting.iteration}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* design thinking */}
      <section className="py-16 pb-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionTitle kicker="Metode" title="Design Thinking" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {konsepinSteps.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.06}>
                <div className="card-soft p-5 h-full" style={{ transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>
                  <span className="font-display text-sm font-bold text-ink-soft">0{i + 1}</span>
                  <h3 className="font-display mt-1 text-xl font-bold" style={{ color: INDIGO }}>{s.name}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
