/**
 * "Where we check whether AI recommends your firm": two rings of the places a
 * local customer looks in. Icons are decorative (aria-hidden), the names are
 * listed as real text under the animation.
 */
import { BRAND_ICONS } from "@/components/ui/brand-icons";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";

const OUTER = ["google", "mapy", "profil", "bing", "facebook"] as const;
const INNER = ["chatgpt", "gemini", "perplexity", "claude"] as const;

/* Marki, których zasady nie pozwalają pokazać logo bez licencji (OpenAI, Microsoft):
   pokazujemy samą nazwę. Wordmark w opisie jest dozwolony, logo nie. */
const TEXT_ONLY: Partial<Record<keyof typeof BRAND_ICONS, string>> = { chatgpt: "ChatGPT", bing: "Bing" };

function Bubble({ id }: { id: keyof typeof BRAND_ICONS }) {
  const b = BRAND_ICONS[id];
  const text = TEXT_ONLY[id];
  if (text) {
    return (
      <span className="orbit-bubble flex h-full w-full items-center justify-center rounded-full border text-[0.6rem] font-bold shadow-sm" title={b.name}>
        {text}
      </span>
    );
  }
  return (
    <span className="orbit-bubble flex h-full w-full items-center justify-center rounded-full border shadow-sm" title={b.name}>
      <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" fill={b.hex} role="img" aria-hidden="true">
        <path d={b.path} />
      </svg>
    </span>
  );
}

export function OrbitCheck() {
  const names = [...INNER, ...OUTER].map((k) => BRAND_ICONS[k].name);
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="relative mx-auto h-[21rem] w-full max-w-[21rem] overflow-hidden sm:h-[24rem] sm:max-w-[24rem]">
        <span className="orbit-core absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center text-[0.7rem] font-bold leading-tight">
          Twoja<br />firma
        </span>
        <OrbitingCircles radius={78} iconSize={42} duration={24} reverse>
          {INNER.map((k) => <Bubble key={k} id={k} />)}
        </OrbitingCircles>
        <OrbitingCircles radius={140} iconSize={44} duration={36}>
          {OUTER.map((k) => <Bubble key={k} id={k} />)}
        </OrbitingCircles>
      </div>
      <figcaption className="mt-2 text-center text-sm leading-snug text-[#555a66]">
        Sprawdzamy: {names.join(", ")}.
      </figcaption>
    </figure>
  );
}
