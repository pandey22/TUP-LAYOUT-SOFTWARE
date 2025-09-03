import {  
  CircuitBoard, 
  Shield,
  GitMerge,
  Cpu,
  CheckCircle,
  Cable,
  Settings
} from "lucide-react";

export const ExpertiseSection = () => {
  const expertiseAreas = [
    {
      icon: CircuitBoard,
      title: "Full-Custom Analog & RF Layout ", 
      description: "Precision layouts for high-performance, low-noise applications"
    },
    {
      icon: GitMerge,
      title: "Mixed-Signal Integration",
      description: "Seamless combination of analog, digital, and RF blocks"
    },
    {
      icon: Cpu,
      title: "Advanced Technology Nodes",
      description: "Proven delivery from 180nm to 2nm FinFET"
    },
    {
      icon: CheckCircle,
      title: "Physical Verification & Tapeout",
      description: "LVS, DRC, PEX, and final sign-off"
    },
    {
      icon: Cable,
      title: "SerDes & High-Speed Interfaces",
      description: "Expertise in 112Gbps+ SerDes and DDR interfaces"
    },
    {
      icon: Settings,
      title: "Design Methodology Leadership",
      description: "Guidelines, team management, and IP development"
    }
  ];

  return (
    <section id="expertise" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Areas of Our <span className="bg-accent-gradient bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Specialized engineering capabilities across critical technology domains
          </p>
        </div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {expertiseAreas.map((area, index) => (
            <div 
              key={index}
              className="bg-card-gradient border border-card-border rounded-xl p-6 shadow-card hover:shadow-elegant hover:border-primary-light/30 transition-all duration-500 animate-fade-up group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300 flex-shrink-0">
                  <area.icon className="w-6 h-6 text-accent" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};