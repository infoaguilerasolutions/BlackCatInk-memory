import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";
import { ArrowDownRight } from "lucide-react";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] pt-14 flex items-center overflow-hidden bg-background scroll-mt-16"
    >
      {/* Background (artistic: dark + mist + grain) */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Background"
          className="h-full w-full object-cover grayscale opacity-35 scale-[1.03]"
        />
        {/* Darken */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Mist */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-white/10" />
        {/* Vignette */}
        <div className="absolute inset-0 [background:radial-gradient(80%_60%_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]" />
        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22 x=%220%22 y=%220%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%223%22 stitchTiles=%22stitch%22/></filter><rect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%220.35%22/></svg>')] " />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full -translate-y-4">
        <div className="container mx-auto px-6 sm:px-10 lg:px-14">
          <div className="py-16">
            {/* Hero grid */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              {/* Left: big title */}
              <div className="lg:col-span-8">
                <h1 className="leading-[0.78] tracking-tight">
                  <span className="block text-[clamp(64px,8vw,140px)] font-black text-white">
                    BLACK CAT
                  </span>
                  <span className="block mt-1 text-[clamp(46px,6vw,110px)] font-black text-white/65">
                    INK
                  </span>
                </h1>

                {/* Artistic subtitle (minimal) */}
                <p className="mt-6 max-w-xl text-base sm:text-lg text-white/70 leading-relaxed">
                  Blackwork, fine line y diseños personalizados.<br />
                  Un enfoque artístico, limpio y atemporal.
                </p>

                {/* CTA under the title (as you wanted) */}
                <div className="mt-10 flex items-center gap-4 flex-wrap">
                  <Button
                    size="lg"
                    onClick={scrollToContact}
                    className="bg-white text-black hover:bg-white/90 px-10 py-6 rounded-full text-lg"
                  >
                    Reservar cita
                    <ArrowDownRight className="ml-2 h-5 w-5" />
                  </Button>

                  <a
                    href="#gallery"
                    className="text-sm uppercase tracking-[0.25em] text-white/70 hover:text-white transition"
                  >
                    Ver galería
                  </a>
                </div>
              </div>

              {/* Right: “editorial” stamp */}
              <div className="lg:col-span-4 lg:justify-self-end">
                <div className="inline-flex flex-col gap-2 rounded-2xl border border-white/12 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Disponibilidad
                  </span>
                  <span className="text-white text-sm">
                    Citas bajo reserva · Respuesta en 24–48h
                  </span>
                </div>
              </div>
            </div>



          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
