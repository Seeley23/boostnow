/**
 * Lead form for the website offer (/strony-internetowe-dobre-miasto). Unlike the
 * audit form (GeoForm) it does not ask for a website address, because the visitor
 * often has none yet; a phone number is optional. Posts form "strona" to contact.php.
 */
import { useRef, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { submitForm } from "@/lib/submitForm";
import { trackFormSubmit } from "@/lib/analytics";
import { ui } from "@/components/audit/auditUi";
import { FormSuccess } from "@/components/FormSuccess";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{6,30}$/;
const inputClass =
  "mt-2 block w-full min-h-12 rounded-lg border border-[#bdb8ad] bg-white px-4 py-3 text-base text-[#14161c] placeholder:text-[#7a7f8a] " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-1 focus-visible:outline-[#0b1020]";

type Fields = { name: string; email: string; phone: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Wpisz imię.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Sprawdź adres e-mail.";
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) e.phone = "Sprawdź numer telefonu.";
  if (!f.consent) e.consent = "Ta zgoda jest potrzebna, żebyśmy mogli odpowiedzieć.";
  return e;
}

export function StronaForm({ location }: { location: string }) {
  const [f, setF] = useState<Fields>({ name: "", email: "", phone: "", message: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const formRef = useRef<HTMLFormElement>(null);
  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => setF((p) => ({ ...p, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(f);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Fields)[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitForm({
        form: "strona",
        name: f.name.trim(),
        email: f.email.trim().toLowerCase(),
        phone: f.phone.trim() || undefined,
        message: f.message.trim() || undefined,
        consent: true,
        website,
      });
      trackFormSubmit("strona_form", { form_location: location, has_message: !!f.message.trim(), has_phone: !!f.phone.trim() });
      setStatus("done");
    } catch (err) {
      setServerMessage(err instanceof Error ? err.message : "Nie udało się wysłać.");
      setStatus("error");
    }
  }

  const err = (k: keyof Fields) =>
    errors[k] ? <p id={`strona-${k}-error`} className="mt-2 text-sm font-medium text-[#b42318]">{errors[k]}</p> : null;
  const aria = (k: keyof Fields) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `strona-${k}-error` : undefined,
  });

  if (status === "done") {
    return (
      <FormSuccess className="mt-8 rounded-xl border border-[#dcd8cf] bg-[#f7f5f0] p-6"
        messageClassName="font-heading text-2xl font-bold text-[#14161c]">
        <p className={`mt-3 ${ui.body}`}>Odezwiemy się w ciągu 24 godzin, żeby umówić bezpłatną rozmowę o Twojej stronie.</p>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="relative mt-8 space-y-5">
      <div>
        <label htmlFor="strona-name" className="block font-semibold">Imię</label>
        <input id="strona-name" name="name" type="text" autoComplete="given-name" maxLength={120}
          value={f.name} onChange={(e) => set("name", e.target.value)} className={inputClass} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="strona-email" className="block font-semibold">E-mail</label>
        <input id="strona-email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none"
          spellCheck={false} maxLength={254} value={f.email} onChange={(e) => set("email", e.target.value)}
          className={inputClass} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="strona-phone" className="block font-semibold">
          Telefon <span className="font-normal text-[#555a66]">(opcjonalnie, jeśli wolisz rozmowę)</span>
        </label>
        <input id="strona-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30}
          value={f.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="strona-message" className="block font-semibold">
          Czym zajmuje się firma? <span className="font-normal text-[#555a66]">(opcjonalnie)</span>
        </label>
        <textarea id="strona-message" name="message" rows={3} maxLength={2000} value={f.message}
          onChange={(e) => set("message", e.target.value)} className={inputClass}
          placeholder="Np. prowadzę zakład fryzjerski i chcę stronę z cennikiem i numerem telefonu." />
      </div>
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="strona-website">Strona</label>
        <input id="strona-website" name="website" tabIndex={-1} autoComplete="off" value={website}
          onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-[#3a3e48]">
          <input name="consent" type="checkbox" checked={f.consent} onChange={(e) => set("consent", e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#0b1020]" {...aria("consent")} />
          <span>
            Zgadzam się na kontakt w sprawie strony internetowej i oferty BoostNow.{" "}
            <Link href="/polityka-prywatnosci" className={`underline underline-offset-2 ${ui.focus}`}>Polityka prywatności</Link>
          </span>
        </label>
        {err("consent")}
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#b42318]">{serverMessage} Możesz też napisać na kontakt@boostnow.pl.</p>
      )}
      <button type="submit" disabled={status === "sending"} className={`${ui.cta} ${ui.focus} w-full sm:w-auto disabled:opacity-60`}>
        {status === "sending" ? "Wysyłanie…" : "Umów bezpłatną rozmowę"}
      </button>
    </form>
  );
}
