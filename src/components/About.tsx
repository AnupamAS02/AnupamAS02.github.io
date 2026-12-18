import Card from "./ui/Card";
import SectionWrapper from "./ui/SectionWrapper";

const skillsData = [
  {
    category: "Penetration Testing Skills",
    items: [
      "WebApps & API Testing",
      "Vulnerability Assessment & Reporting",
      "Proof-of-Concept & Exploit Development",
      "Black Box & Gray Box Testing",
      "Business Logic Exploitation",
      "Mobile App Testing",
      "XSS",
      "Broken Access Control (IDOR)",
      "Information Disclosure",
      "File Upload",
    ],
  },
  {
    category: "Tools & Technologies",
    items: [
      "Burp Suite Pro",
      "OWASP ZAP",
      "Nessus",
      "Kali Linux",
      "Bash Scripting",
      "Postman",
      "SQLMap",
      "Nmap",
      "MobSF",
      "apktool",
      "Frida",
      "API Testing",
    ],
  },
];

const About = () => {
  return (
    <SectionWrapper id="about" title="About Me" position={1}>
      <div className="grid lg:grid-cols-[1fr_260px] gap-8 lg:gap-12 items-start">
        <div className="flex flex-col gap-6 text-subtle flex-1 min-w-0 text-sm lg:text-base leading-relaxed">
          <p>
            I’m Anupam Singh, a penetration tester. I started with bug
            bounty hunting during my B.Sc (2022–2024),
            reporting 19 valid bugs and earning around $3,000 from security
            programs. After graduation I joined Lunacal, where I have spent 2
            years as a penetration tester on a live product.
          </p>

          <p>
            My work covers web application and API security testing,
            vulnerability assessment, and business logic testing using manual
            and automated methods. Testing requires written authorisation and
            an agreed scope.
          </p>

          <p>
            <span className="text-primary">Education:</span> B.Sc,
            Dr. Bhimrao Ambedkar University, Agra (2021–2024).
          </p>

          <p>
            I hold a{" "}
            <span className="text-primary">Certified Ethical Hacker (CEH)</span>{" "}
            credential from EC-Council (valid through 2027) and have hands-on
            experience with tools such as
            <span className="text-primary"> Burp Suite Pro</span>, OWASP ZAP,
            Nessus, Kali Linux, SQLMap, Nmap, and Postman, and I test mobile apps with
            MobSF, apktool and Frida. My areas of focus include broken access
            control (IDOR), information disclosure, file upload flaws, cross-site
            scripting (XSS), and business logic flaws.
          </p>

          <p>
            Outside of professional engagements, I actively sharpen my skills on
            platforms like Hack The Box and TryHackMe, focusing on red teaming
            and exploit development in lab environments.
          </p>
        </div>

        <figure className="terminal-panel max-w-[320px] w-full mx-auto">
          <div className="terminal-bar"><span className="text-accent">ABOUT THE RESEARCHER</span></div>
          <img src="/profile.png" alt="Anupam Singh" width="320" height="320" loading="lazy" className="w-full h-72 object-cover object-top" />
          <figcaption className="px-5 py-4 text-sm font-semibold">Anupam Singh</figcaption>
        </figure>

      </div>
      <hr className="border-t border-secondary my-8" />
      <div className="grid md:grid-cols-2 gap-8">
        {skillsData.map(({ category, items }) => (
          <div key={category}>
            <h3 className="text-xl font-bold text-foreground mb-6">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <Card
                  key={item}
                  className="chip-glow px-3 py-1 cursor-default font-mono text-xs sm:text-sm text-subtle rounded-md duration-300 font-medium w-fit hover:border-primary hover:text-primary transition-colors"
                >
                  {item}
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default About;
