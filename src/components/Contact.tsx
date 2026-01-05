// src/components/Contact.tsx
import { useEffect, useMemo, useState } from "react";

const COOLDOWN_MS = 10 * 60 * 1000; // 10 minutos
const LOCK_KEY = "blackcat_contact_lock_until";
const MAX_FILES = 2;
const MAX_FILE_SIZE_MB = 6;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const SUBMITTED_KEY = "blackcat_contact_submitted"; // Persistent lock key

type FormState = {
    name: string;
    phone: string;
    email: string;
    service: string;
    date: string;
    message: string;
    website: string; // honeypot
};

export default function Contact() {
    const [form, setForm] = useState<FormState>({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
        message: "",
        website: "",
    });

    const [files, setFiles] = useState<File[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false); // Modal state

    const [lockUntil, setLockUntil] = useState<number>(() => {
        const v = Number(localStorage.getItem(LOCK_KEY) || "0");
        return Number.isFinite(v) ? v : 0;
    });

    // Persistent submitted check
    const [alreadySubmitted, setAlreadySubmitted] = useState(() => {
        return localStorage.getItem(SUBMITTED_KEY) === "true";
    });

    const isLocked = useMemo(() => {
        return alreadySubmitted || Date.now() < lockUntil;
    }, [alreadySubmitted, lockUntil]);

    useEffect(() => {
        if (!isLocked) return;
        // Only check cooldown timer if not permanently submitted
        if (!alreadySubmitted) {
            const t = setInterval(() => {
                const v = Number(localStorage.getItem(LOCK_KEY) || "0");
                setLockUntil(Number.isFinite(v) ? v : 0);
            }, 1000);
            return () => clearInterval(t);
        }
    }, [isLocked, alreadySubmitted]);

    const remainingMin = Math.ceil(Math.max(0, (lockUntil - Date.now()) / 1000) / 60);

    const onChange =
        (key: keyof FormState) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                setForm((p) => ({ ...p, [key]: e.target.value }));
            };

    const validateFiles = (incoming: File[]) => {
        if (incoming.length > MAX_FILES) return `Máximo ${MAX_FILES} imágenes.`;
        for (const f of incoming) {
            if (!f.type.startsWith("image/")) return "Solo se permiten archivos de imagen.";
            if (f.size > MAX_FILE_SIZE_BYTES) return `Cada imagen debe pesar menos de ${MAX_FILE_SIZE_MB}MB.`;
        }
        const seen = new Set<string>();
        for (const f of incoming) {
            const k = `${f.name}-${f.size}`;
            if (seen.has(k)) return "Has adjuntado imágenes duplicadas.";
            seen.add(k);
        }
        return null;
    };

    const onFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError(null);
        const list = Array.from(e.target.files || []);
        const next = list.slice(0, MAX_FILES);
        const msg = validateFiles(next);
        if (msg) {
            setFiles([]);
            setError(msg);
            e.target.value = "";
            return;
        }
        setFiles(next);
    };

    const lockForm = () => {
        const until = Date.now() + COOLDOWN_MS;
        localStorage.setItem(LOCK_KEY, String(until));
        setLockUntil(until);
    };

    const setPermanentLock = () => {
        localStorage.setItem(SUBMITTED_KEY, "true");
        setAlreadySubmitted(true);
    }

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLocked || isSubmitting) return;

        setError(null);

        // Honeypot
        if (form.website.trim().length > 0) {
            lockForm();
            return;
        }

        const msg = validateFiles(files);
        if (msg) {
            setError(msg);
            return;
        }

        setIsSubmitting(true);

        try {
            const fd = new FormData();
            Object.entries(form).forEach(([k, v]) => fd.append(k, v));
            files.forEach((f, idx) => fd.append(`image_${idx + 1}`, f, f.name));

            const res = await fetch(import.meta.env.VITE_CONTACT_WEBHOOK_URL, {
                method: "POST",
                body: fd,
            });
            if (!res.ok) throw new Error("No se pudo enviar la solicitud.");

            lockForm();
            setPermanentLock();

            setForm({ name: "", phone: "", email: "", service: "", date: "", message: "", website: "" });
            setFiles([]);

            setSubmitted(true);
        } catch (err: any) {
            console.error(err);
            setError(err?.message || "Error enviando el formulario.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // ✅ Layout compacto y editorial
    return (
        <section id="contact" className="py-16 sm:py-20 bg-background scroll-mt-16 relative">
            <div className="mx-auto w-full max-w-[900px] px-6 sm:px-10">
                <div className="mb-8 sm:mb-10">
                    <div className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground/80">
                        Reserva
                    </div>
                    <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
                        Reserva tu cita
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                        Citas bajo reserva · Respuesta en 24–48h
                    </p>
                </div>

                {/* Card compacta */}
                <div className={["rounded-2xl border border-border bg-card p-4 sm:p-6", isLocked ? "opacity-70" : ""].join(" ")}>
                    <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

                        {/* Honeypot */}
                        <div className="hidden" aria-hidden="true">
                            <input value={form.website} onChange={onChange("website")} tabIndex={-1} />
                        </div>

                        {/* Nombre */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Nombre *
                            </label>
                            <input
                                required
                                value={form.name}
                                onChange={onChange("name")}
                                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground/40"
                                placeholder="Tu nombre"
                                disabled={isLocked || isSubmitting}
                            />
                        </div>

                        {/* Teléfono */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Teléfono *
                            </label>
                            <input
                                required
                                value={form.phone}
                                onChange={onChange("phone")}
                                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground/40"
                                placeholder="Tu teléfono"
                                disabled={isLocked || isSubmitting}
                            />
                        </div>

                        {/* Email full */}
                        <div className="sm:col-span-2">
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Email *
                            </label>
                            <input
                                required
                                type="email"
                                value={form.email}
                                onChange={onChange("email")}
                                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground/40"
                                placeholder="tu@email.com"
                                disabled={isLocked || isSubmitting}
                            />
                        </div>

                        {/* Servicio */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Servicio *
                            </label>
                            <select
                                required
                                value={form.service}
                                onChange={onChange("service")}
                                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground/40"
                                disabled={isLocked || isSubmitting}
                            >
                                <option value="">Selecciona un servicio</option>
                                <option>Blackwork</option>
                                <option>Fine line</option>
                                <option>Cover / Rework</option>
                                <option>Diseño personalizado</option>
                            </select>
                        </div>

                        {/* Fecha */}
                        <div>
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Fecha preferida *
                            </label>
                            <input
                                required
                                type="date"
                                value={form.date}
                                onChange={onChange("date")}
                                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-foreground/40"
                                disabled={isLocked || isSubmitting}
                            />
                        </div>

                        {/* Imágenes full */}
                        <div className="sm:col-span-2">
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Adjuntar imágenes (máx. {MAX_FILES})
                            </label>

                            <div className="rounded-xl border border-border bg-background p-3">
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={onFilesChange}
                                    className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-foreground file:px-3 file:py-2 file:text-background hover:file:opacity-90 cursor-pointer"
                                    disabled={isLocked || isSubmitting}
                                />
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                                    <p className="text-xs text-muted-foreground">
                                        Máx. {MAX_FILES} imágenes · {MAX_FILE_SIZE_MB}MB por imagen.
                                    </p>

                                    {/* File List */}
                                    {files.length > 0 && (
                                        <div className="flex gap-2">
                                            {files.map((f) => (
                                                <span key={`${f.name}-${f.size}`} className="text-[10px] bg-foreground/5 border border-foreground/10 px-2 py-0.5 rounded-md text-foreground/70 truncate max-w-[150px]">
                                                    {f.name}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Mensaje */}
                        <div className="sm:col-span-2">
                            <label className="block text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-2">
                                Mensaje (opcional)
                            </label>
                            <textarea
                                rows={4}
                                value={form.message}
                                onChange={onChange("message")}
                                className="w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-foreground/40 resize-none"
                                placeholder="Zona del cuerpo, tamaño aproximado y referencias…"
                                disabled={isLocked || isSubmitting}
                            />
                            <p className="mt-2 text-xs text-muted-foreground">
                                Consejo: añade 2–3 referencias y medidas aproximadas.
                            </p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="sm:col-span-2 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* CTA */}
                        <div className="sm:col-span-2 flex items-center justify-between gap-4 mt-2">
                            <p className="text-xs text-muted-foreground hidden sm:block">
                                {alreadySubmitted ? "Solicitud enviada." : isLocked
                                    ? `Formulario bloqueado (${remainingMin} min).`
                                    : "* Responderemos en 24–48h (bajo reserva)."}
                            </p>

                            <button
                                type="submit"
                                disabled={isLocked || isSubmitting}
                                className="ml-auto h-10 rounded-full bg-foreground px-6 text-sm font-medium text-background hover:opacity-90 disabled:opacity-50 transition-opacity"
                            >
                                {isSubmitting ? "Enviando..." : isLocked ? "Bloqueado" : "Enviar solicitud"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* ✅ Custom Editorial Modal */}
            {submitted && (
                <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center px-6">
                    <div className="w-full max-w-md rounded-2xl bg-black border border-white/10 p-8 text-center shadow-2xl">

                        <div className="text-[11px] uppercase tracking-[0.35em] text-white/50 mb-4">
                            Reserva
                        </div>

                        <h3 className="text-white text-2xl font-semibold mb-3">
                            Solicitud enviada
                        </h3>

                        <p className="text-white/70 text-sm leading-relaxed">
                            Hemos recibido tu solicitud.<br />
                            Te responderemos en un plazo de <span className="text-white">24–48h</span>.
                        </p>

                        <p className="mt-4 text-white/40 text-xs">
                            Trabajamos únicamente con cita previa.
                        </p>

                        <button
                            onClick={() => setSubmitted(false)}
                            className="mt-6 inline-flex items-center justify-center rounded-full px-6 py-2 text-sm border border-white/20 text-white/80 hover:border-white hover:text-white transition"
                        >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
