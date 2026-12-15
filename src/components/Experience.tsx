import Card from "./ui/Card";
import SectionWrapper from "./ui/SectionWrapper";

const images = Array.from(
  { length: 12 },
  (_, i) => `/bounty-companies/${i + 1}.svg`
);

const Experience = () => {
  return (
    <SectionWrapper
      id="experience"
      title="Experience"
      position={2}
      className="mt-16 sm:mt-24"
    >
      <Card className="px-6 py-8 sm:px-8 flex flex-col border-l-2 border-l-accent">
        <a
          href="https://www.lunacal.ai/"
          className="text-lg sm:text-xl font-bold hover:underline block w-fit"
        >
          Lunacal.ai
        </a>
        <p className="text-sm sm:text-base text-primary mt-2 font-medium">
          QA &amp; Security Engineer
        </p>
        <p className="text-sm sm:text-base font-medium">
          December 2024 - Present · 2 years
        </p>
        <div className="text-sm sm:text-base mt-6 flex flex-col gap-4 text-subtle leading-relaxed">
          <p>
            I joined Lunacal after graduation and look after both the security
            and the quality of the product. I test the web app and its APIs for
            security bugs, using manual and automated methods, and report what
            I find with clear steps to reproduce.
          </p>
          <p>
            On the QA side, I test new features before they ship: I write and
            run test cases, find edge cases, document issues for the developers,
            and check each fix once it lands.
          </p>
          <p>
            I work closely with the development team in an agile setup, giving
            remediation guidance and verifying fixes, so security problems get
            fixed quickly and the team learns from each one.
          </p>
        </div>
      </Card>

      <Card className="mt-6 px-6 py-8 sm:px-8 flex flex-col border-l-2 border-l-accent">
        <h3 className="text-lg sm:text-xl font-bold">Bug Bounty Hunter</h3>
        <p className="text-sm sm:text-base text-primary mt-2 font-medium">
          Multiple security programs · during graduation
        </p>
        <p className="text-sm sm:text-base font-medium">2020 - 2024</p>
        <div className="text-sm sm:text-base mt-6 flex flex-col gap-4 text-subtle leading-relaxed">
          <p>
            While studying for my B.Sc in Mathematics, I hunted on bug bounty
            programs and earned around $3,000 from multiple security programs.
          </p>
          <p>
            I reported 19 valid bugs: 5 XSS, 4 IDOR, 4 Information Disclosure,
            2 Dependency Confusion, 2 Business Logic and 2 Open Redirect. I also
            reported a bug to the State of California government (ca.gov).
          </p>
        </div>
      </Card>
      <hr className="border-t border-secondary my-8" />

      <h3 className="text-xl font-bold text-foreground mb-6">
        Bounty Acknowledgement
      </h3>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 md:gap-6">
        {images.map((src, index) => (
          <Card
            key={index}
            className="h-24 sm:h-28 flex items-center justify-center p-2 bg-background hover:border-accent transition duration-300"
          >
            <img
              src={src}
              alt={`Bounty Logo ${index + 1}`}
              className="w-full h-full object-contain rounded-md"
            />
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Experience;
