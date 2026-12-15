import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import Button from "./Button";
import CountUp from "./ui/CountUp";
import Reveal from "./ui/Reveal";
import Typewriter from "./ui/Typewriter";

const stats = [
  { to: 2, suffix: " years", label: "QA + Security at Lunacal" },
  { to: 19, suffix: " bugs", label: "reported in bug bounty" },
  { to: 3000, prefix: "~$", label: "earned in bounties" },
];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);

  // Moves the green glow and the lit-up grid to follow the mouse.
  const followPointer = (event: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - box.left}px`);
    el.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  return (
    <header ref={ref} onPointerMove={followPointer} tabIndex={-1} id="top" className="reference-hero pt-32 pb-16 sm:pt-40 sm:pb-20 text-center">
      <div aria-hidden="true" className="hero-grid" />
      <div aria-hidden="true" className="hero-grid hero-grid-lit" />
      <div aria-hidden="true" className="hero-glow" />
      <div className="relative flex flex-col items-center gap-7 sm:gap-8">
        <Typewriter prompt="anupam@portfolio:~" command="whoami" output="security & qa engineer · bug bounty hunter" />
        <h1 className="hero-heading">I’m Anupam Singh.<br /><span className="text-accent hero-heading-accent">Security &amp; QA Engineer.<span aria-hidden="true" className="terminal-cursor blink-cursor">_</span></span></h1>
        <p className="text-subtle text-base sm:text-xl leading-relaxed max-w-[740px]">
          2 years of QA and security testing at Lunacal, and bug bounty hunting
          since college. I find access-control and business-logic bugs in web
          apps and APIs, write clear reports, and help developers verify fixes.
        </p>
        <dl className="grid grid-cols-3 gap-2 sm:gap-6 w-full max-w-[680px]">
          {stats.map(({ to, prefix, suffix, label }, index) => (
            <Reveal key={label} delay={0.15 + index * 0.1}>
              <div className="focus-card lift stat-card h-full px-2 py-3 sm:p-5">
                <dt className="sr-only">{label}</dt>
                <dd className="font-bold text-lg sm:text-3xl text-accent whitespace-nowrap"><CountUp to={to} prefix={prefix} suffix={suffix} /></dd>
                <dd className="text-[11px] leading-snug sm:text-sm text-subtle mt-1">{label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <Button href="#contact" className="h-14 px-8 gap-3 font-semibold glow-button">Contact Anupam <ArrowUpRight size={18} aria-hidden="true" /></Button>
          <a href="#experience" className="inline-flex justify-center items-center gap-3 min-h-14 px-8 border border-accent/35 rounded-md text-accent text-sm font-semibold hover:bg-accent/10 transition-colors">See my track record <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <p className="text-subtle text-xs sm:text-sm leading-relaxed max-w-[660px]">
          Testing requires written authorisation from the system owner and an agreed scope.
          Let’s discuss fit, scope, and availability first.
        </p>
      </div>
      <div className="relative grid sm:grid-cols-3 gap-4 mt-14 sm:mt-20 text-left">
        {[
          ["01 / ASSESS", "Web & API security", "Vulnerability assessment and business logic testing."],
          ["02 / DOCUMENT", "Evidence-led findings", "Clear documentation and practical remediation guidance."],
          ["03 / VALIDATE", "Work with developers", "Collaborative fix validation within an agreed scope."],
        ].map(([label, title, text], index) => (
          <Reveal key={label} delay={index * 0.1}>
            <div className="focus-card lift h-full p-6 sm:p-7">
              <p className="font-mono text-xs tracking-wider text-accent mb-4">{label}</p>
              <h2 className="font-bold text-lg mb-3">{title}</h2>
              <p className="text-sm text-subtle leading-relaxed">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </header>
  );
};

export default Hero;
