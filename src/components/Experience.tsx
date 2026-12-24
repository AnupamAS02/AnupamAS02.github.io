import { Landmark } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import BountyPayouts from "./BountyPayouts";
import CountUp from "./ui/CountUp";
import Reveal from "./ui/Reveal";
import SectionWrapper from "./ui/SectionWrapper";

const images = Array.from(
  { length: 12 },
  (_, i) => `/bounty-companies/${i + 1}.svg`
);

const milestones = [
  { when: "2021", title: "Started B.Sc", text: "Dr. Bhimrao Ambedkar University, Agra" },
  { when: "2022", title: "Started bug bounty", text: "Hunting on public security programs" },
  { when: "2024", title: "Graduated", text: "19 valid bugs and ~$3,000 earned" },
  { when: "Dec 2024", title: "Joined Lunacal", text: "Penetration Tester" },
  { when: "Now", title: "2 years in", text: "Pentesting a live product", live: true },
];

const findings: [string, number][] = [
  ["XSS", 5],
  ["IDOR", 4],
  ["Information Disclosure", 4],
  ["Dependency Confusion", 2],
  ["Business Logic", 2],
  ["Open Redirect", 2],
];
const mostFound = Math.max(...findings.map(([, count]) => count));

const ease = [0.16, 1, 0.3, 1] as const;

const Timeline = () => {
  const reduce = useReducedMotion();
  const line = (axis: "x" | "y") =>
    reduce
      ? {}
      : {
          initial: { [axis === "x" ? "scaleX" : "scaleY"]: 0 },
          whileInView: { [axis === "x" ? "scaleX" : "scaleY"]: 1 },
          viewport: { once: true, margin: "0px 0px -80px 0px" },
          transition: { duration: 1.4, ease },
        };

  return (
    <div className="relative mb-10">
      <motion.span aria-hidden="true" className="timeline-line hidden md:block absolute left-[10px] right-[10px] top-[10px] h-px origin-left" {...line("x")} />
      <motion.span aria-hidden="true" className="timeline-line md:hidden absolute top-[10px] bottom-[10px] left-[10px] w-px origin-top" {...line("y")} />
      <ol className="relative grid gap-7 md:grid-cols-5 md:gap-4">
        {milestones.map(({ when, title, text, live }, index) => (
          <li key={when} className="flex md:flex-col gap-4 md:gap-5">
            <motion.span
              aria-hidden="true"
              className={`timeline-dot ${live ? "timeline-dot-live" : ""}`}
              {...(reduce
                ? {}
                : {
                    initial: { scale: 0 },
                    whileInView: { scale: 1 },
                    viewport: { once: true },
                    transition: { delay: 0.25 + index * 0.22, type: "spring", stiffness: 320, damping: 18 },
                  })}
            />
            <Reveal delay={0.3 + index * 0.22} className="min-w-0">
              <p className="font-mono text-xs tracking-wider text-accent">{when}</p>
              <p className="font-bold mt-1">{title}</p>
              <p className="text-sm text-subtle mt-1 leading-relaxed">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
};

const FindingsDashboard = () => {
  const reduce = useReducedMotion();
  return (
    <figure className="terminal-panel findings-panel h-full">
      <figcaption className="terminal-bar">
        <span className="text-accent">findings.log</span>
        <span>2022 – 2024</span>
      </figcaption>
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="findings-stat">
            <p className="text-xl sm:text-3xl font-bold text-accent whitespace-nowrap"><CountUp to={19} /></p>
            <p className="text-xs text-subtle mt-1">valid bugs reported</p>
          </div>
          <div className="findings-stat">
            <p className="text-xl sm:text-3xl font-bold text-accent whitespace-nowrap"><CountUp to={3000} prefix="~$" /></p>
            <p className="text-xs text-subtle mt-1">earned in bounties</p>
          </div>
        </div>
        <ul className="flex flex-col gap-3.5">
          {findings.map(([type, count], index) => (
            <li key={type} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 items-center">
              <span className="text-sm text-foreground truncate">{type}</span>
              <span className="font-mono text-sm text-accent tabular-nums">{count}</span>
              <span aria-hidden="true" className="col-span-2 h-2 rounded-full bg-secondary/60 overflow-hidden">
                <motion.span
                  className="findings-bar block h-full rounded-full origin-left"
                  style={{ width: `${(count / mostFound) * 100}%` }}
                  {...(reduce
                    ? {}
                    : {
                        initial: { scaleX: 0 },
                        whileInView: { scaleX: 1 },
                        viewport: { once: true },
                        transition: { duration: 1.1, delay: 0.2 + index * 0.1, ease },
                      })}
                />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-accent">
          <Landmark size={16} aria-hidden="true" />
          Also reported a bug to ca.gov
        </p>
      </div>
    </figure>
  );
};

const Experience = () => {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      position={2}
      className="mt-16 sm:mt-24"
    >
      <Timeline />

      <Reveal>
        <div className="exp-card lift px-6 py-8 sm:px-8 flex flex-col">
          <a
            href="https://www.lunacal.ai/"
            className="text-lg sm:text-xl font-bold hover:underline block w-fit"
          >
            Lunacal.ai
          </a>
          <p className="text-sm sm:text-base text-primary mt-2 font-medium">
            Penetration Tester
          </p>
          <p className="text-sm sm:text-base font-medium">
            December 2024 - Present · 2 years
          </p>
          <div className="text-sm sm:text-base mt-6 flex flex-col gap-4 text-subtle leading-relaxed">
            <p>
              I joined Lunacal after graduation as a penetration tester. I test
              the web app and its APIs for security bugs, using manual and
              automated methods, and report what I find with clear steps to
              reproduce.
            </p>
            <p>
              I test new features before they ship, so security issues are
              caught before release. I document each finding for the developers
              and re-test every fix once it lands.
            </p>
            <p>
              I work closely with the development team in an agile setup, giving
              remediation guidance and verifying fixes, so security problems get
              fixed quickly and the team learns from each one.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-6">
        <div className="exp-card lift grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-8 px-6 py-8 sm:px-8">
          <div className="flex flex-col">
            <h3 className="text-lg sm:text-xl font-bold">Bug Bounty Hunter</h3>
            <p className="text-sm sm:text-base text-primary mt-2 font-medium">
              Multiple security programs · during graduation
            </p>
            <p className="text-sm sm:text-base font-medium">2022 - 2024</p>
            <div className="text-sm sm:text-base mt-6 flex flex-col gap-4 text-subtle leading-relaxed">
              <p>
                While studying for my B.Sc, I hunted on bug bounty
                programs and earned around $3,000 from multiple security programs.
              </p>
              <p>
                I reported 19 valid bugs: 5 XSS, 4 IDOR, 4 Information Disclosure,
                2 Dependency Confusion, 2 Business Logic and 2 Open Redirect. I also
                reported a bug to the State of California government (ca.gov).
              </p>
            </div>
          </div>
          <FindingsDashboard />
        </div>
      </Reveal>

      <hr className="border-t border-secondary my-10" />

      <BountyPayouts />

      <hr className="border-t border-secondary my-10" />

      <h3 className="text-xl font-bold text-foreground mb-6">
        Bounty Acknowledgement
      </h3>
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? "true" : undefined} className="marquee-set">
              {images.map((src, index) => (
                <li key={src} className="logo-tile">
                  <img
                    src={src}
                    alt={copy === 0 ? `Bounty Logo ${index + 1}` : ""}
                    className="w-full h-full object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;
