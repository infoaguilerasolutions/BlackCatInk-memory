// src/components/About.tsx
import { Button } from "@/components/ui/button";

export default function About() {
    const scrollToGallery = () => {
        document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="about" className="relative overflow-hidden text-white scroll-mt-16">
            {/* Background (mismo estilo que el hero, SIN imagen) */}
            <div className="absolute inset-0 z-0">
                {/* Base dark */}
                <div className="absolute inset-0 bg-black" />
                {/* Mist (arranca en negro sólido para empalmar con el hero) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
                {/* Vignette */}
                <div className="absolute inset-0 [background:radial-gradient(80%_60%_at_50%_25%,rgba(255,255,255,0.06),transparent_60%)]" />
                {/* Grain overlay */}
                <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22 x=%220%22 y=%220%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%220.35%22/></svg>')] " />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-14 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <h2 className="text-[clamp(36px,5vw,64px)] font-black tracking-tight leading-[1]">
                            Dirección artística,
                            <br />
                            línea limpia.
                        </h2>

                        <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl">
                            Blackwork, fine line y piezas personalizadas. Diseños pensados
                            para leerse bien hoy y dentro de años.
                        </p>

                        <ul className="mt-8 space-y-3 text-white/70">
                            <li>— Boceto → ajuste contigo → tatuaje.</li>
                            <li>— Contraste, composición y longevidad.</li>
                            <li>— Citas bajo reserva · Respuesta en 24–48h.</li>
                        </ul>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Button
                                onClick={scrollToContact}
                                className="h-11 rounded-full px-6 bg-white text-black hover:bg-white/90"
                            >
                                Reservar cita
                            </Button>

                            <button
                                onClick={scrollToGallery}
                                className="text-[12px] uppercase tracking-[0.35em] text-white/70 hover:text-white transition"
                            >
                                Ver galería
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-5 lg:pl-10 flex items-end">
                        <div className="text-sm text-white/55 leading-relaxed max-w-sm">
                            Trabajamos solo con cita previa.
                            <br />
                            Si tienes referencias, zona del cuerpo y tamaño aproximado,
                            podremos orientarte mejor desde el primer mensaje.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
