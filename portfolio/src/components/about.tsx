import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="px-(--container-edge) py-24 sm:py-32">
      <div className="mx-auto grid max-w-360 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="text-eyebrow text-accent-light">01 — About</p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="text-display-3 max-w-3xl text-paper">
              I care about the whole stack of a product — not just whether the API responds
              correctly, but whether the interface built on top of it is one people actually
              want to use.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper-soft sm:text-lg">
              My projects tend to start as a full-stack problem and end as a UI/UX one: a
              booking flow needs a seat map that actually feels spatial, an audit tool needs to
              show its evidence instead of hiding behind a score, a workspace app needs role
              permissions that don&apos;t get in the way of the people using it. I write the
              backend and design the frontend because the two decisions constantly inform each
              other.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper-soft sm:text-lg">
              That habit of thinking in systems started outside code, in an Electrical
              Engineering degree — more on that below.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-eyebrow text-mute">Focus</dt>
                <dd className="mt-2 text-paper">Full-stack engineering</dd>
              </div>
              <div>
                <dt className="text-eyebrow text-mute">Also</dt>
                <dd className="mt-2 text-paper">UI/UX &amp; design systems</dd>
              </div>
              <div>
                <dt className="text-eyebrow text-mute">Approach</dt>
                <dd className="mt-2 text-paper">Ship it, evidence over claims</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
