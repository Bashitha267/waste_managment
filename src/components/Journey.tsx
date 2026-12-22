import { approach, mission, vision } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Journey() {
  return (
    <section className="overflow-x-clip bg-mist py-20" aria-labelledby="journey">
      <div className="wrap grid gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-forest">How we work</p>
          <h2 id="journey" className="h2">Our journey with your waste</h2>
          <ol className="mt-10 ml-4 border-l-2 border-leaf">
            {approach.map((step, i) => (
              <li key={step.title} className="relative pb-9 pl-10 last:pb-0">
                <span className="absolute top-0 -left-[1.1rem] grid size-8 place-items-center rounded-full bg-forest text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="text-lg font-semibold text-forest">{step.title}</h3>
                <p className="mt-1">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col justify-center gap-6">
          <Reveal from="right">
            <div className="rounded-tl-[3rem] rounded-br-[3rem] bg-forest p-8 text-white">
              <h3 className="eyebrow text-mint">Our vision</h3>
              <p className="mt-4 text-lg">{vision}</p>
            </div>
          </Reveal>
          <Reveal from="right">
            <div className="rounded-tr-[3rem] rounded-bl-[3rem] border border-leaf/40 bg-white p-8">
              <h3 className="eyebrow text-forest">Our mission</h3>
              <p className="mt-4 text-lg">{mission}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
