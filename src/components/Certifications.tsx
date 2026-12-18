import Card from "./ui/Card";
import SectionWrapper from "./ui/SectionWrapper";

const certifications = [
  {
    title: "Certified Ethical Hacker (CEH Practical), EC-Council",
    date: "July 2024 – July 2027",
    description:
      "Trained in ethical hacking, penetration testing, and vulnerability assessment using industry-standard tools.",
    image: "/ceh-certificate.jpg",
    imageAlt:
      "Certified Ethical Hacker (Practical) certificate awarded to Anupam Singh by EC-Council, valid 15 July 2024 to 14 July 2027",
  },
];

const Certifications = () => {
  return (
    <SectionWrapper
      id="certifications"
      className="mt-16 sm:mt-24"
      position={3}
      title="Trainings & Certificates"
    >
      <div className="flex flex-col gap-6">
        {certifications.map((certificate, index) => {
          return (
            <Card
              key={index}
              className="lift relative hover:z-30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 px-4 sm:px-8 py-8"
            >
              <div className="flex flex-col">
                <h3 className="text-lg sm:text-xl font-bold">
                  {certificate.title}
                </h3>
                <p className="font-medium">{certificate.date}</p>
                <div className="mt-6 flex flex-col gap-4 text-subtle text-sm sm:text-base">
                  <p className="">{certificate.description}</p>
                </div>
              </div>
              {certificate.image && (
                <img
                  src={certificate.image}
                  alt={certificate.imageAlt}
                  width="132"
                  height="168"
                  loading="lazy"
                  tabIndex={0}
                  className="w-[132px] h-auto shrink-0 self-start sm:self-center rounded-sm border border-secondary shadow-md cursor-zoom-in origin-top-left sm:origin-right transition-transform duration-300 ease-out hover:scale-[2] focus:scale-[2] sm:hover:scale-[3] sm:focus:scale-[3] hover:z-40 focus:z-40 hover:shadow-2xl focus:outline-none"
                />
              )}
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Certifications;
