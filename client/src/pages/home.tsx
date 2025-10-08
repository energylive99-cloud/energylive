import { ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/ui/section-header";

const inverterBrands = [
  { name: "HUAWEI", subtitle: "Smart PV" },
  { name: "SOLIS", subtitle: "Inverter" },
  { name: "SUNGROW", subtitle: "Power" },
  { name: "FRONIUS", subtitle: "International" },
  { name: "SMA", subtitle: "Solar Tech" },
  { name: "GROWATT", subtitle: "New Energy" },
  { name: "GOODWE", subtitle: "Smart Energy" },
];

const services = [
  {
    id: "pv-genset",
    title: "PV Genset Controller",
    description: "Advanced hybrid power management system that intelligently integrates solar PV systems with diesel generators. Optimizes energy generation, reduces fuel consumption, and ensures seamless power transition.",
    features: ["Intelligent load management", "Zero export to grid", "Fuel optimization"],
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "bms",
    title: "Battery Management System",
    description: "Essential electronic system that monitors and controls rechargeable batteries, especially lithium-ion types used in solar, EVs, and energy storage systems. Ensures safety and longevity.",
    features: ["Real-time monitoring", "Cell balancing technology", "Safety protection"],
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "cloud-om",
    title: "Cloud-Based O&M System",
    description: "Digital platform with SOS provision designed to monitor, manage, and respond to operational issues in renewable energy assets. Enables remote diagnostics and rapid response.",
    features: ["24/7 system monitoring", "SOS emergency response", "Performance analytics"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
];

const clients = [
  {
    name: "University of Agriculture Faisalabad",
    type: "University",
    description: "Powered with PV Genset Energy Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    name: "Indus Hospital",
    type: "Hospital",
    description: "Empowered with Reliable PV Genset Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    name: "Shahida Islam Medical College",
    type: "Medical College",
    description: "Advanced Solar Energy Installation",
    date: "October 7, 2025",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Solar panels against blue sky" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-secondary/80"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white mb-6" data-testid="hero-title">
              Engineering Beyond Limits
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 mb-4 max-w-3xl mx-auto" data-testid="hero-subtitle">
              PV DG Synchronization Solution in Pakistan
            </p>
            <p className="text-lg text-white/80 mb-12 max-w-4xl mx-auto" data-testid="hero-description">
              Leading provider of cost-effective solar solutions | PV Genset Controller | Zero Export Systems | Multi-Inverter Cloud Monitoring
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                asChild 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg shadow-2xl transform hover:scale-105 transition-all"
                data-testid="button-whatsapp-cta"
              >
                <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                  WhatsApp: +92 312 4752852
                </a>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white hover:bg-white/20 px-8 py-4 text-lg"
                asChild
                data-testid="button-explore-services"
              >
                <a href="#services">
                  Explore Services
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce" data-testid="scroll-indicator">
          <ChevronDown className="w-6 h-6 text-white" />
        </div>
      </section>

      {/* Solar Inverter Brands Section */}
      <section className="py-20 bg-white" data-testid="brands-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Trusted Solar Inverter Brands"
            subtitle="We work with world-leading inverter manufacturers to deliver reliable solar solutions"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 items-center">
            {inverterBrands.map((brand, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow" data-testid={`brand-${brand.name.toLowerCase()}`}>
                <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{brand.name}</div>
                  <p className="text-xs text-muted-foreground">{brand.subtitle}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-muted-foreground" data-testid="brands-description">
              Our Smart Meter integration makes all inverters suitable for microgrid projects with PV Genset Controller and Zero Export functionality
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Our Services"
            subtitle="End-to-end solar energy solutions tailored for the Pakistani market"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="overflow-hidden shadow-lg hover-lift" data-testid={`service-${service.id}`}>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-48 object-cover" 
                />
                <CardContent className="p-6">
                  <h3 className="text-2xl font-display font-bold text-foreground mb-3" data-testid={`service-title-${service.id}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`service-description-${service.id}`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start" data-testid={`service-feature-${service.id}-${index}`}>
                        <CheckCircle className="w-5 h-5 text-secondary mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="link" className="p-0 text-primary font-semibold" data-testid={`service-learn-more-${service.id}`}>
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-white" data-testid="clients-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Our Valued Clients"
            subtitle="Powering Pakistan's leading institutions with reliable solar energy solutions"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, index) => (
              <Card key={index} className="overflow-hidden shadow-lg hover-lift border border-border" data-testid={`client-${index}`}>
                <img 
                  src={client.image} 
                  alt={client.name} 
                  className="w-full h-48 object-cover" 
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      client.type === 'University' ? 'bg-secondary/10 text-secondary' : 
                      client.type === 'Hospital' ? 'bg-accent/10 text-accent' : 
                      'bg-primary/10 text-primary'
                    }`} data-testid={`client-type-${index}`}>
                      {client.type}
                    </span>
                    <span className="text-sm text-muted-foreground" data-testid={`client-date-${index}`}>
                      {client.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-2" data-testid={`client-name-${index}`}>
                    {client.name}
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid={`client-description-${index}`}>
                    {client.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg" data-testid="button-view-all-clients">
              <a href="/clients">
                View All Clients
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
