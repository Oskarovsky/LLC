import type { Dictionary } from "@/app/[lang]/dictionaries";
import { brand } from "@/config/brand";
import { Reveal } from "@/components/Reveal";

export function Contact({ dict }: { dict: Dictionary }) {
  return (
    <section id="contact" className="section contact">
      <Reveal>
        <p className="eyebrow">{dict.contact.eyebrow}</p>
        <h2 className="section__title">{dict.contact.title}</h2>
        <p className="section__lead">{dict.contact.lead}</p>
        <a className="btn btn--primary contact__cta" href={`mailto:${brand.email}`}>
          {dict.contact.cta}
        </a>
        <p className="contact__mail">{brand.email}</p>
        <p className="contact__note">{dict.contact.note}</p>
      </Reveal>
    </section>
  );
}
