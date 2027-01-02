/**
 * "Where we check whether AI recommends your firm": two rings of the places a
 * local customer looks in. Names only: the brands' logos need permission from
 * their owners (OpenAI, Microsoft, Google, Meta), so we show plain text chips.
 * The chips are decorative (aria-hidden), the names are also real text below.
 */
import { OrbitingCircles } from "@/components/ui/orbiting-circles";

const OUTER = ["Google", "Mapy Google", "Profil Firmy", "Bing", "Facebook"] as const;
const INNER = ["ChatGPT", "Gemini", "Perplexity", "Claude"] as const;

function Chip({ name }: { name: string }) {
  return (
    <span className="orbit-bubble flex h-full w-full items-center justify-center whitespace-nowrap rounded-full border text-[0.62rem] font-semibold shadow-sm">
      {name}
    </span>
  );
}

export function OrbitCheck() {
  const names = [...INNER, ...OUTER];
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div aria-hidden="true" className="relative mx-auto h-[21rem] w-full max-w-[21rem] overflow-hidden sm:h-[24rem] sm:max-w-[24rem]">
        <span className="orbit-core absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center text-[0.7rem] font-bold leading-tight">
          Twoja<br />firma
        </span>
        <OrbitingCircles radius={66} iconSize={26} itemWidth={62} duration={24} reverse>
          {INNER.map((k) => <Chip key={k} name={k} />)}
        </OrbitingCircles>
        <OrbitingCircles radius={130} iconSize={26} itemWidth={74} duration={36}>
          {OUTER.map((k) => <Chip key={k} name={k} />)}
        </OrbitingCircles>
      </div>
      <figcaption className="mt-2 text-center text-sm leading-snug text-[#555a66]">
        Sprawdzamy: {names.join(", ")}.
      </figcaption>
    </figure>
  );
}
