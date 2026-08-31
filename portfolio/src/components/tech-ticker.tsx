import { stack } from "@/lib/content";

const items = Array.from(new Set(stack.flatMap((c) => c.items)));

export function TechTicker() {
  return (
    <div
      className="relative overflow-hidden border-y border-line py-5"
      role="presentation"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap motion-reduce:animate-none">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-eyebrow flex items-center gap-10 text-mute">
            {item}
            <span className="text-accent-light">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
