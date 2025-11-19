import { MapPin, Database, Building2, Truck, FileCheck, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: MapPin,
    title: "36 States & UTs Coverage",
    description: "Complete pan-India challan services from Kashmir to Kanyakumari",
  },
  {
    icon: Database,
    title: "National Database",
    description: "Direct integration with Vahan & Sarathi government databases",
  },
  {
    icon: Building2,
    title: "Multi-State Services",
    description: "Check and pay challans from multiple states in one dashboard",
  },
  {
    icon: Truck,
    title: "Fleet Management",
    description: "Corporate solutions for businesses managing multiple vehicles",
  },
  {
    icon: FileCheck,
    title: "Document Verification",
    description: "RC, License, Insurance, PUC & Fitness certificate verification",
  },
  {
    icon: Scale,
    title: "Legal Support",
    description: "Expert legal consultation and court representation across India",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Nation-Level Services
          </h2>
          <p className="text-xl text-primary font-semibold mb-2">
            India's Most Comprehensive Traffic Challan Platform
          </p>
          <p className="text-muted-foreground">
            Serving All 36 States & Union Territories
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All Services
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">36</div>
            <p className="text-muted-foreground">States & UTs</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">500+</div>
            <p className="text-muted-foreground">RTOs Connected</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">2M+</div>
            <p className="text-muted-foreground">Challans Processed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
