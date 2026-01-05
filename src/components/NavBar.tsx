import { useState } from "react";
import { Menu } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#hero" },
    { name: "Galería", href: "#gallery" },
    { name: "Estudio", href: "#about" },
    { name: "Contacto", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-md border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-14">
          {/* Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="flex items-center gap-3 group"
          >
            <img
              src={logo}
              alt="Black Cat Ink"
              className="h-9 w-9 rounded-full border border-border/60 bg-white/5 p-1"
            />
            <div className="leading-none">
              <div className="text-[13px] font-semibold tracking-[0.22em] uppercase text-foreground group-hover:text-foreground transition">
                BLACK CAT INK
              </div>
              <div className="text-[11px] tracking-[0.28em] uppercase text-white">
                Barcelona
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-[12px] uppercase tracking-[0.28em] text-muted-foreground/80 hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* CTA (minimal pill) */}
            <Button
              size="sm"
              onClick={() => handleNavClick("#contact")}
              className="h-9 rounded-full px-5 bg-foreground text-background hover:bg-foreground/90"
            >
              Reservar cita
            </Button>
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Abrir menú</span>
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[280px] sm:w-[320px]">
                <SheetHeader>
                  <SheetTitle className="text-left tracking-[0.2em] uppercase">
                    BLACK CAT INK
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col space-y-5 mt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="text-[13px] uppercase tracking-[0.28em] text-foreground/90 hover:text-foreground transition-colors py-1"
                    >
                      {link.name}
                    </a>
                  ))}

                  <Button
                    className="w-full mt-2 rounded-full h-11"
                    onClick={() => handleNavClick("#contact")}
                  >
                    Reservar cita
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
