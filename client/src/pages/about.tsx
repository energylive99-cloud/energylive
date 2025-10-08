import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/section-header";
import { Eye, Target, Users, CheckCircle, ArrowRight } from "lucide-react";

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Innovation",
    description: "Continuously developing cutting-edge solutions for the Pakistani energy market"
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: "Quality",
    description: "Maintaining the highest standards in manufacturing and service delivery"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Customer Focus",
    description: "Building long-term relationships through exceptional service and support"
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "Sustainability",
    description: "Promoting clean energy solutions for a sustainable future"
  }
];

const milestones = [
  {
    year: "2018",
    title: "Company Founded",
    description: "Energy Live established with focus on local solar solutions"
  },
  {
    year: "2019",
    title: "First Major Project",
    description: "Successful installation at University of Agriculture Faisalabad"
  },
  {
    year: "2020",
    title: "Cloud Platform Launch",
    description: "Launched EnergyLive Cloud for multi-inverter monitoring"
  },
  {
    year: "2021",
    title: "Healthcare Expansion",
    description: "Expanded into healthcare sector with hospital installations"
  },
  {
    year: "2022",
    title: "100+ Projects",
    description: "Reached milestone of 100 successful installations"
  },
  {
    year: "2023",
    title: "Advanced BMS",
    description: "Launched advanced Battery Management System products"
  },
  {
    year: "2024",
    title: "500+ Clients",
    description: "Served over 500 institutions across Pakistan"
  },
  {
    year: "2025",
    title: "Industry Leader",
    description: "Recognized as leading solar solutions provider in Pakistan"
  }
];

export default function About() {
  return (
    <div className="min-h-screen py-20" data-testid="about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Energy Live Team Working" 
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              data-testid="about-hero-image"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-xl">
              <p className="text-3xl font-bold" data-testid="success-number">500+</p>
              <p className="text-sm">Successful Projects</p>
            </div>
          </div>

          <div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6" data-testid="about-main-title">
              Who We Are
            </h1>
            <p className="text-lg text-muted-foreground mb-6" data-testid="about-intro-1">
              Energylive is a multi-dimensional and versatile company focusing on making alternate & cheap solar solutions for the Pakistani market which are very cheap and modified.
            </p>
            <p className="text-lg text-muted-foreground mb-6" data-testid="about-intro-2">
              Some of these items are very expensive if imported from overseas. On the other hand, the same solution developed by Energylive is less expensive and can be modified according to requirements.
            </p>
            <p className="text-lg text-muted-foreground mb-8" data-testid="about-intro-3">
              The cloud of Energylive is very versatile as it has options to show the data from multiple inverters like Huawei, Fronius, SMA, Solis, Growatt, etc. This cloud will be a platform for the data from all the inverters and it will be easy to compare the data from different inverters at a single stop.
            </p>

            <div className="flex items-center space-x-4" data-testid="professional-services">
              <div className="flex items-center justify-center w-16 h-16 bg-secondary/10 rounded-full">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-foreground">Friendly & Professional Services</h4>
                <p className="text-muted-foreground">Creating positive atmospheres and building strong relationships</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <Card className="p-8 shadow-lg" data-testid="vision-card">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground">Our Vision</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed" data-testid="vision-text">
              We always strive to be recognized in the renewable energy sector as a provider of cost-effective & highly efficient solar solutions. We build trust and teamwork, diligently improve our high standards of manufacturing solar solutions products, keep our services efficient & continue to support our business network.
            </p>
          </Card>

          <Card className="p-8 shadow-lg" data-testid="mission-card">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground">Our Mission</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed" data-testid="mission-text">
              Our mission is to be competitive as a reliable & customized monitoring solutions manufacturer in Commercial, Industrial & international markets. Introducing the latest technology, product innovation, & quality improvement are the main goals of our company's rapid growth.
            </p>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <SectionHeader 
            title="Our Core Values"
            subtitle="The principles that guide our work and relationships with clients"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center shadow-lg hover-lift" data-testid={`value-${index}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  {value.icon}
                </div>
                <h4 className="text-xl font-display font-bold text-foreground mb-3" data-testid={`value-title-${index}`}>
                  {value.title}
                </h4>
                <p className="text-muted-foreground" data-testid={`value-description-${index}`}>
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Company Statistics */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-12 mb-20">
          <SectionHeader 
            title="Our Impact in Numbers"
            subtitle="Measurable results across Pakistan's energy sector"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-projects">
              <div className="text-4xl lg:text-5xl font-display font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground font-medium">Projects Completed</div>
            </div>
            <div className="text-center" data-testid="stat-clients">
              <div className="text-4xl lg:text-5xl font-display font-bold text-secondary mb-2">300+</div>
              <div className="text-muted-foreground font-medium">Happy Clients</div>
            </div>
            <div className="text-center" data-testid="stat-capacity">
              <div className="text-4xl lg:text-5xl font-display font-bold text-accent mb-2">50MW</div>
              <div className="text-muted-foreground font-medium">Total Capacity Installed</div>
            </div>
            <div className="text-center" data-testid="stat-experience">
              <div className="text-4xl lg:text-5xl font-display font-bold text-primary mb-2">7+</div>
              <div className="text-muted-foreground font-medium">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Company Timeline */}
        <div className="mb-20">
          <SectionHeader 
            title="Our Journey"
            subtitle="Key milestones in our growth and development"
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-start" data-testid={`milestone-${index}`}>
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10">
                    {milestone.year}
                  </div>
                  <div className="ml-8 flex-1">
                    <Card className="p-6 shadow-md hover-lift">
                      <h4 className="text-xl font-display font-bold text-foreground mb-2" data-testid={`milestone-title-${index}`}>
                        {milestone.title}
                      </h4>
                      <p className="text-muted-foreground" data-testid={`milestone-description-${index}`}>
                        {milestone.description}
                      </p>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <SectionHeader 
            title="Our Leadership Team"
            subtitle="Experienced professionals driving innovation in renewable energy"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center shadow-lg" data-testid="team-member-1">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                CEO
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-2">Chief Executive Officer</h4>
              <p className="text-muted-foreground mb-4">Leading strategic vision and business development</p>
              <p className="text-sm text-muted-foreground">15+ years in renewable energy sector</p>
            </Card>

            <Card className="p-6 text-center shadow-lg" data-testid="team-member-2">
              <div className="w-24 h-24 bg-gradient-to-br from-secondary to-accent rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                CTO
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-2">Chief Technology Officer</h4>
              <p className="text-muted-foreground mb-4">Overseeing technical innovation and product development</p>
              <p className="text-sm text-muted-foreground">12+ years in energy systems engineering</p>
            </Card>

            <Card className="p-6 text-center shadow-lg" data-testid="team-member-3">
              <div className="w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                COO
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-2">Chief Operating Officer</h4>
              <p className="text-muted-foreground mb-4">Managing operations and client relationships</p>
              <p className="text-sm text-muted-foreground">10+ years in project management</p>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl p-12 shadow-lg">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="cta-description">
            Join hundreds of satisfied clients who have transformed their energy infrastructure with our innovative solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              data-testid="cta-contact"
            >
              <a href="/contact">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              data-testid="cta-whatsapp"
            >
              <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
