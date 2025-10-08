import { CheckCircle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/section-header";

const services = [
  {
    id: "pv-genset",
    title: "PV Genset Controller",
    description:
      "Hybrid controller that integrates solar PV and diesel gensets to reduce fuel usage and ensure continuous power.",
    features: [
      "Smart load management",
      "Fuel cost optimization",
      "Automatic source switching",
      "Real-time monitoring",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/hybrid-solar-system.jpg",
    applications: [
      "Industries",
      "Commercial sites",
      "Hospitals",
      "Educational institutes",
    ],
  },
  {
    id: "bms",
    title: "Battery Management System (BMS)",
    description:
      "A safety and performance system for lithium-ion batteries used in solar, EV, and energy storage solutions.",
    features: [
      "Real-time voltage monitoring",
      "Cell balancing",
      "Temperature control",
      "SOC estimation",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/battery-management-system.jpg",
    applications: [
      "Energy storage",
      "EVs",
      "Solar systems",
      "Off-grid solutions",
    ],
  },
  {
    id: "cloud-om",
    title: "Cloud-Based O&M System",
    description:
      "Remotely manage and maintain renewable energy systems using advanced cloud technology and SOS alerts.",
    features: [
      "24/7 remote monitoring",
      "SOS emergency alerts",
      "Predictive maintenance",
      "Performance reports",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/solar-monitoring-software.jpg",
    applications: ["Solar farms", "Wind energy", "Industrial solar", "Microgrids"],
  },
  {
    id: "thermal",
    title: "Thermal Imaging of Solar Panels",
    description:
      "Infrared inspections to detect faults, hotspots, and inefficiencies in solar panels before they cause losses.",
    features: [
      "Hotspot detection",
      "Preventive maintenance",
      "Detailed IR reports",
      "Performance insights",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/thermal-camera-solar.jpg",
    applications: [
      "Solar maintenance",
      "Warranty inspection",
      "Quality assurance",
      "Energy audits",
    ],
  },
  {
    id: "monitoring",
    title: "Solar Monitoring System",
    description:
      "Track and optimize solar generation performance with cloud-based dashboards and instant alerts.",
    features: [
      "Real-time monitoring",
      "App connectivity",
      "Cloud data access",
      "Analytics and alerts",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/solar-monitoring-dashboard.jpg",
    applications: [
      "Commercial sites",
      "Solar farms",
      "Rooftop solar",
      "Industries",
    ],
  },
  {
    id: "lithium-solution",
    title: "All-in-One Lithium Solution",
    description:
      "Compact integrated power system combining inverter, charge controller, and Li-ion battery for efficiency.",
    features: [
      "Compact design",
      "Plug-and-play setup",
      "Smart BMS included",
      "Remote monitoring",
    ],
    image:
      "https://energylive.pk/wp-content/uploads/2024/08/lithium-solar-system.jpg",
    applications: [
      "Homes",
      "Shops",
      "Off-grid locations",
      "Commercial setups",
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen py-20" data-testid="services-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Solar Energy Services"
          subtitle="Comprehensive solutions for all your renewable energy needs in Pakistan"
        />

        <div className="space-y-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <Card className="overflow-hidden shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Card>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                <h2 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-6">
                  {service.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Key Features:</h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-secondary mr-3 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Applications:</h3>
                  <div className="flex flex-wrap gap-2">
                    {service.applications.map((app, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
                >
                  <a
                    href="https://wa.me/923124752852"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn More <ArrowRight className="w-5 h-5 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
