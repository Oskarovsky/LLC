import type { Dictionary } from "@/app/[lang]/dictionaries";
import { portfolio } from "@/config/portfolio";
import { Reveal } from "@/components/Reveal";

export function Portfolio({ dict }: { dict: Dictionary }) {
  return (
    <section id="work" className="section work">
      <Reveal>
        <p className="eyebrow">{dict.work.eyebrow}</p>
        <h2 className="section__title">{dict.work.title}</h2>
        <p className="section__lead">{dict.work.lead}</p>
      </Reveal>

      <ul className="work__list">
        {portfolio.map((item, i) => {
          const copy = dict.work.items[item.id as keyof typeof dict.work.items];
          const inner = (
            <>
              <div className="work__meta">
                <span className="work__name">{copy.name}</span>
                <span className="work__role">{copy.role}</span>
              </div>
              <p className="work__body">{copy.body}</p>
              <div className="work__foot">
                <ul className="work__stack">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                {item.url ? (
                  <span className="work__open">{dict.work.open} →</span>
                ) : null}
              </div>
            </>
          );

          return (
            <Reveal key={item.id} delay={i * 70}>
              <li>
                {item.url ? (
                  <a
                    className="work__row"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="work__row work__row--static">{inner}</div>
                )}
              </li>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
