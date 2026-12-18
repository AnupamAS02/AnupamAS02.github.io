import SectionWrapper from "./ui/SectionWrapper";

const EMAIL = "theanupamsingh01@gmail.com";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anupamas02/" },
  { label: "HackerOne", href: "https://hackerone.com/anupam-singh" },
  { label: "Medium", href: "https://medium.com/@anupamas02" },
];

const Contact = () => {
  return (
    <SectionWrapper className="my-16 sm:my-24" id="contact" title="Get in touch" position={4}>
      <div className="flex flex-col items-start gap-8 max-w-[700px]">
        <p className="text-subtle leading-relaxed">
          I’m happy to discuss security assessments or penetration testing job opportunities.
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="text-xl sm:text-3xl font-semibold text-foreground break-all underline decoration-secondary decoration-1 underline-offset-8 hover:decoration-accent transition-colors"
        >
          {EMAIL}
        </a>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm list-none p-0 m-0">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-subtle hover:text-foreground underline underline-offset-4 decoration-secondary hover:decoration-accent transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-subtle border-t border-secondary pt-4 w-full">
          Security testing needs prior written authorisation from the system owner and an agreed scope.
        </p>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
