import type { Content } from "../types";
import { Figure, Paragraphs, SectionTitle } from "./common";

/** Section « L'Institut » (#introduction) : photos et présentation. */
export function IntroductionSection({ introduction }: { introduction: Content["introduction"] }) {
  return (
    <section id="introduction">
      <a href="#introduction">
        <SectionTitle level={3} title={introduction.title} backTo="" />
      </a>
      <div className="left">
        {introduction.images.map((image) => (
          <Figure key={image} image={image} />
        ))}
      </div>
      <div className="right">
        <Paragraphs texts={introduction.text} />
      </div>
    </section>
  );
}
