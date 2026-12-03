import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "@/components/Reveal";

export function Method({ dict }: { dict: Dictionary }) {
  return (
    <section id="method" className="section method">
      <Reveal>
        <p className="eyebrow">{dict.method.eyebrow}</p>
        <h2 className="section__title">{dict.method.title}</h2>
        <p className="section__lead">{dict.method.lead}</p>
      </Reveal>

      <ol className="method__list">
        {dict.method.points.map((point, i) => (
          <Reveal key={point.title} delay={i * 90}>
            <li className="method__item">
              <span className="method__index" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
