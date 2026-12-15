import { cn } from "@utils/index";
import Reveal from "./Reveal";

type SectionWrapperProps = {
  children: React.ReactNode;
  id: string;
  className?: string;
  title: string;
  position: number;
};

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, id, className, title, position }) => (
  <section tabIndex={-1} id={id} aria-labelledby={`${id}-title`} className={cn("w-full border-t border-secondary pt-10 sm:pt-12", className)}>
    <Reveal>
      <div className="flex items-center gap-4 mb-8">
        <span aria-hidden="true" className="font-mono text-accent text-sm">[0{position}]</span>
        <h2 id={`${id}-title`} className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        <span aria-hidden="true" className="section-rule hidden sm:block h-px flex-1 ml-4" />
      </div>
    </Reveal>
    <Reveal delay={0.08}>{children}</Reveal>
  </section>
);

export default SectionWrapper;
