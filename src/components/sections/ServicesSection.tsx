import { CheckCircle } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      title: "On-Demand Layout Engineers",
      description:
        "Get instant access to contract layout engineers who bring deep expertise across analog, digital, and mixed-signal domains.",
      features: [
        "Experience from 180nm to 2nm advanced nodes, including FinFET tech",
        "Hands-on delivery of floorplanning, block-level layout, and verification",
        "Contributions to SerDes, PLLs, DDR interfaces, and high-speed I/O designs",
        "Familiarity with multi-foundry workflows (TSMC, Samsung, GlobalFoundries)",
        "Ability to scale resources to match project size and complexity",
      ],
    },
    {
      title: "End-to-End Layout Engineering Services",
      description:
        "Comprehensive layout solutions covering the full design cycle, from architecture to tape-out.",
      features: [
        "Expertise in custom analog, RF, and mixed-signal layouts",
        "Strong capabilities in LVS, DRC, PEX verification, and timing closure",
        "Multi-foundry experience across TSMC, Samsung, Intel, GF, and UMC nodes",
        "Support for IP development, standard cell libraries, and physical verification",
        "Ownership of documentation and sign-off deliverables for successful tape-out",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/45">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            What{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              We Do
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive layout engineering services tailored to
            your technology needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <h3 className="text-2xl font-bold mb-4 hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start text-sm leading-relaxed animate-fade-in"
                    style={{
                      animationDelay: `${index * 200 + featureIndex * 100}ms`,
                    }}
                  >
                    <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
