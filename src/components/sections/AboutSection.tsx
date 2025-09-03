import { Users, Shield, Target, CheckCircle } from "lucide-react";

export const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced layout engineers with industry expertise"
    },
    {
      icon: Shield,
      title: "Secure & Trusted",
      description: "Security-first development with compliance standards"
    },
    {
      icon: Target,
      title: "Proven Results",
      description: "Delivering mission-critical systems across industries"
    }
  ];

  const trustedBy = [
    "Apple",
    "Broadcom",
    "Intel", 
    "Microsoft",
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              About <span className="bg-accent-gradient bg-clip-text text-transparent">TeamUP Tech</span>
            </h2>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              TeamUP Tech provides specialized layout engineering services for the software and technology sector, supporting projects at leading companies such as Apple, Broadcom, Intel, Microsoft, Cadence, and Marvell. With decades of experience in advanced technology nodes (from 180nm to cutting-edge 2nm FinFET), our engineers have led and delivered high-performance analog, digital, and mixed-signal layouts for industry-defining products. 
            </p>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              By combining proven expertise in SerDes, PLLs, memory macros, and optical computing modules, we help our clients accelerate time-to-market and deliver reliable, innovative solutions.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
                    <feature.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Trusted By Section */}
          <div className="animate-fade-up animation-delay-300">
            <div className="bg-card-gradient border border-card-border rounded-2xl p-8 shadow-card">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Trusted by Industry Leaders
              </h3>
              
              <div className="space-y-4">
                {trustedBy.map((company, index) => (
                  <div 
                    key={company}
                    className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/50 hover:border-primary-light/30 transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="font-medium">{company}</span>
                    <div className="flex space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div 
                          key={i}
                          className="w-2 h-2 bg-accent rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};