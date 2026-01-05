
export default function Footer() {
  return (
    <footer className="bg-black text-white/80">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">

          {/* CONTACTO */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.35em] text-white/50 mb-4">
              Contacto
            </div>

            <ul className="space-y-3 text-sm">
              <li>Carrer del Born, 15<br />08003 · Barcelona</li>
              <li>+34 123 456 789</li>
              <li className="text-white/60">info@blackcattattoo.com</li>
            </ul>
          </div>

          {/* HORARIO */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.35em] text-white/50 mb-4">
              Horario
            </div>

            <ul className="space-y-3 text-sm">
              <li className="flex justify-between max-w-[220px]">
                <span>Lunes – Viernes</span>
                <span className="text-white/60">10:00 – 20:00</span>
              </li>
              <li className="flex justify-between max-w-[220px]">
                <span>Sábado</span>
                <span className="text-white/60">11:00 – 19:00</span>
              </li>
              <li className="flex justify-between max-w-[220px]">
                <span>Domingo</span>
                <span className="text-white/40">Cerrado</span>
              </li>
            </ul>
          </div>

          {/* REDES */}
          <div>
            <div className="text-[11px] uppercase tracking-[0.35em] text-white/50 mb-4">
              Síguenos
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="text-white/60 hover:text-white transition"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-white transition"
                aria-label="Facebook"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} Black Cat Tattoo Studio</span>
          <span>Barcelona</span>
        </div>
      </div>
    </footer>
  );
}
