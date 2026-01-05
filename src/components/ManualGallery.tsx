// src/components/ManualGallery.tsx
import { useMemo, useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// ✅ Auto-load all images from directory (Vite)
const galleryModules = import.meta.glob("@/assets/gallery/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
}) as Record<string, string>;

// Sort by filename to ensure order: 01, 02, 03...
const GALLERY = Object.entries(galleryModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src);

console.log("Gallery Images Loaded:", GALLERY);

type Tag = "Blackwork" | "Fine line" | "Flash" | "Cover";
type Item = {
    id: string;
    src: string;
    title: string;
    tag: Tag;
    height?: "sm" | "md" | "lg" | "xl";
    featured?: boolean;
};

const ITEMS: Item[] = [
    { id: "1", src: GALLERY[0], title: "Blackwork · Ornamental", tag: "Blackwork", height: "xl" },
    { id: "2", src: GALLERY[1], title: "Flash · Tradicional", tag: "Flash", height: "md" },
    { id: "3", src: GALLERY[2], title: "Flash · Lettering", tag: "Flash", height: "lg" },
    { id: "4", src: GALLERY[3], title: "Fine line · Botánico", tag: "Fine line", height: "sm" },
    { id: "5", src: GALLERY[4], title: "Cover · Rework", tag: "Cover", height: "md" },
    { id: "6", src: GALLERY[5], title: "Blackwork · Geométrico", tag: "Blackwork", height: "sm" },
    { id: "7", src: GALLERY[6], title: "Fine line · Minimal", tag: "Fine line", height: "lg" },
    { id: "8", src: GALLERY[7], title: "Cover · Sombra", tag: "Cover", height: "md" },
];

function useRevealOnScroll<T extends HTMLElement>(options?: IntersectionObserverInit) {
    const ref = useRef<T | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("is-revealed");
                    io.disconnect(); // reveal once
                }
            },
            { threshold: 0.15, rootMargin: "0px 0px -10% 0px", ...options }
        );

        io.observe(el);
        return () => io.disconnect();
    }, [options]);

    return ref;
}

// Subcomponent for individual gallery cards to handle hook logic
const GalleryCard = ({ item, index, onClick }: { item: Item; index: number; onClick: () => void }) => {
    const cardRef = useRevealOnScroll<HTMLButtonElement>();

    const aspect =
        item.height === "xl"
            ? "aspect-[3/4]"
            : item.height === "lg"
                ? "aspect-[4/5]"
                : item.height === "md"
                    ? "aspect-[16/10]"
                    : "aspect-[16/9]";

    return (
        <button
            ref={cardRef}
            onClick={onClick}
            className="group relative mb-4 w-full break-inside-avoid overflow-hidden rounded-2xl bg-black text-left 
            transition hover:shadow-2xl hover:ring-1 hover:ring-white/10
            opacity-0 translate-y-6 scale-[0.98]
            [transition-property:opacity,transform] duration-700 ease-out"
            style={{ transitionDelay: `${Math.min(index * 70, 420)}ms` }}
        >
            <div className={`relative w-full ${aspect}`} style={{ transform: "translateZ(0)" }}>
                <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-95 
                    transition duration-700 
                    group-hover:opacity-100 group-hover:scale-[1.03] 
                    will-change-transform"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 transition group-hover:opacity-100" />

                {/* Tag SOLO en hover */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-white/80 border border-white/20 rounded-full px-3 py-1 backdrop-blur-sm bg-black/20">
                        {item.tag}
                    </span>
                </div>

                {/* Title */}
                <div className="absolute left-4 right-4 bottom-4 transition duration-300 opacity-0 group-hover:opacity-100">
                    <div className="text-white text-sm sm:text-base font-medium tracking-wide">{item.title}</div>
                </div>
            </div>
        </button>
    );
};

export default function ManualGallery() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const open = (idx: number) => setOpenIndex(idx);
    const close = () => setOpenIndex(null);
    const prev = () => setOpenIndex((v) => (v === null ? v : (v - 1 + ITEMS.length) % ITEMS.length));
    const next = () => setOpenIndex((v) => (v === null ? v : (v + 1) % ITEMS.length));

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (openIndex === null) return;
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [openIndex]);

    return (
        <section id="gallery" className="py-20 bg-background scroll-mt-16">
            <div className="container mx-auto px-6 sm:px-10 lg:px-16">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-xl">
                        <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground/80">Galería</div>
                        <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight">Selección curada</h2>
                        <p className="mt-3 max-w-xl text-muted-foreground">
                            Una selección curada de trabajos. Click para ver en detalle.
                        </p>
                    </div>
                </div>

                {/* ✅ Masonry real sin huecos (CSS columns) */}
                <div className="mt-10 [column-count:1] sm:[column-count:2] lg:[column-count:3] [column-gap:16px]">
                    {ITEMS.map((item, idx) => (
                        <GalleryCard key={item.id} item={item} index={idx} onClick={() => open(idx)} />
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {openIndex !== null && (
                <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm">
                    <div className="absolute inset-0" onClick={close} />
                    <div className="relative h-full w-full flex items-center justify-center p-4 sm:p-10">
                        <div className="relative w-full max-w-5xl">
                            <img
                                src={ITEMS[openIndex].src}
                                alt={ITEMS[openIndex].title}
                                className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/10 bg-black"
                            />

                            <div className="mt-4 flex items-center justify-between text-white/80">
                                <div>
                                    <div className="text-[11px] uppercase tracking-[0.35em]">{ITEMS[openIndex].tag}</div>
                                    <div className="mt-1 text-white text-lg font-medium">{ITEMS[openIndex].title}</div>
                                </div>

                                <div className="flex gap-2">
                                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={prev}>
                                        <ChevronLeft className="h-4 w-4" />
                                    </Button>
                                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={next}>
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={close}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
