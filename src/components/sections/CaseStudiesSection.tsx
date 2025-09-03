import { useState } from "react";
import { Button } from "@/components/ui/enhanced-button";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const CaseStudiesSection = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number | null>(null);

  const caseStudies = [
    {
      company: "Apple",
      project: "High-Speed SerDes Layout for Mobile Devices",
      description:
        "At Apple, our engineers contributed to 3nm/7nm SerDes circuits, supporting next-generation mobile platforms with robust floorplanning and verification.",
      color: "text-blue-400",
      problem:
        "Apple required ultra-high-speed SerDes designs to support next-gen mobile platforms in 3nm/7nm nodes.",
      solution:
        "Our layout engineers delivered precise floorplanning, DRC/LVS verification, and optimization for signal integrity across multiple SerDes lanes.",
      impact:
        "Delivered reliable, power-efficient layouts that supported Apple’s advanced product launches, ensuring design readiness under aggressive schedules.",
      fullTechnologies:
        "Cadence Virtuoso, Calibre, TSMC 3nm/7nm FinFET",
    },
    {
      company: "Broadcom",
      project: "Advanced PLL & High-Speed Clocks",
      description:
        "Our team worked on Broadcom’s 3nm/5nm designs, ensuring high-performance PLL and clock circuits for enterprise networking chips.",
      color: "text-red-400",
      problem:
        "Broadcom needed low-jitter, high-speed PLLs and clock designs in advanced nodes.",
      solution:
        "Engineers designed and verified layouts for multiple PLL blocks, ensuring compliance with strict timing and reliability requirements.",
      impact:
        "Enabled Broadcom to achieve performance and scalability targets in its networking SoCs.",
      fullTechnologies:
        "Cadence Virtuoso, Synopsys Laker, Calibre, TSMC 3nm/5nm",
    },
    {
      company: "Microsoft",
      project: "High-Speed Mixed-Signal Blocks for AI Hardware",
      description:
        "At Microsoft, we supported AI hardware by delivering 2nm high-speed PLL and bias circuits with optimized floorplanning and verification.",
      color: "text-green-400",
      problem:
        "Microsoft’s AI division required advanced PLLs and high-speed analog circuits for 2nm process AI accelerators.",
      solution:
        "Engineers created block- and cell-level layouts, optimized bias circuits, and ensured compliance with DRC/LVS checks.",
      impact:
        "Strengthened Microsoft’s AI hardware capabilities with scalable, power-optimized designs.",
      fullTechnologies:
        "Cadence Virtuoso, Calibre, TSMC 2nm.",
    },
    {
      company: "Intel",
      project: "SerDes Layout for High-Speed Computing Systems",
      description:
        "At Intel, our engineers worked on 7nm/16nm SerDes and high-speed DPLL blocks for next-gen computing solutions.",
      color: "text-purple-400",
      problem:
        "Intel needed reliable SerDes and DPLL layouts for its next-generation high-performance computing platforms.",
      solution:
        "Delivered layouts across multiple nodes (7nm/16nm), ensuring robust power delivery and timing closure.",
      impact:
        "Improved Intel’s data communication performance, enabling smoother silicon bring-up.",
      fullTechnologies:
        "Virtuoso, Pegasus, PVS, Synopsys ICV, TSMC 7nm/16nm",
    },
  ];

  const openCaseStudy = (index: number) => {
    setSelectedCaseStudy(index);
  };

  const closeCaseStudy = () => {
    setSelectedCaseStudy(null);
  };

  return (
    <section id="case-studies" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Case Studies &{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              Outcomes Delivered
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world impact through innovative Layout engineering solutions
          </p>
        </div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-card-gradient border border-card-border rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-elegant transition-all duration-500 animate-fade-up group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-accent mb-1 truncate">
                  {study.company}
                </h3>
                <h4 className="text-base sm:text-lg font-semibold mb-3 text-foreground">
                  {study.project}
                </h4>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                {study.description}
              </p>

              <div className="flex justify-left">
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 px-10 py-5 bg-blue-600 text-white font-semibold rounded-lg shadow-md 
             transition-all duration-300 ease-in-out 
             hover:bg-blue-700 hover:shadow-[0_0_15px_rgba(37,99,235,0.8)] 
             active:scale-95"
                  onClick={() => openCaseStudy(index)}
                >
                  Read Full Case Study
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Dialog */}
        <Dialog open={selectedCaseStudy !== null} onOpenChange={closeCaseStudy}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card-gradient border border-card-border">
            {selectedCaseStudy !== null && (
              <>
                <DialogHeader className="border-b border-border/50">
                  <DialogTitle className="text-2xl font-bold text-accent mb-1">
                    {caseStudies[selectedCaseStudy]?.company}
                  </DialogTitle>
                  <DialogDescription className="text-lg font-semibold text-foreground">
                    {caseStudies[selectedCaseStudy]?.project}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Problem</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Solution</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">Impact</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {caseStudies[selectedCaseStudy]?.impact}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-accent mb-3">
                      Tools & Technologies
                    </h4>
                    <p className="text-muted-foreground">
                      {caseStudies[selectedCaseStudy]?.fullTechnologies}
                    </p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
