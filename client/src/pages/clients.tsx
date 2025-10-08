import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "@/components/ui/section-header";

const clients = [
  {
    name: "Shahida Islam Medical Complex",
    type: "Medical Complex",
    description: "Complete Solar Energy Solution by EnergyLive.pk",
    date: "October 7, 2025",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Healthcare"
  },
  {
    name: "Shahida Islam Medical College",
    type: "Medical College", 
    description: "Advanced Solar Energy Installation by EnergyLive.pk",
    date: "October 7, 2025",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Rashid Minhas School",
    type: "School",
    description: "Reliable Solar Power System by EnergyLive.pk",
    date: "October 7, 2025",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Bloomfield Hall School",
    type: "School",
    description: "Smart Solar Energy System by EnergyLive.pk",
    date: "October 7, 2025",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "University of Agriculture Faisalabad",
    type: "University",
    description: "Our Valued Client Powered with PV Genset Energy Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Divisional Public School & College Sahiwal",
    type: "School & College",
    description: "Our Valued Client Empowered with PV Genset Energy Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "National University of Computer and Engineering",
    type: "University",
    description: "Our Valued Client Empowered with PV Genset Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Qarshi University",
    type: "University",
    description: "Our Valued Client Powered with PV Genset Energy Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Indus Hospital",
    type: "Hospital",
    description: "Our Valued Client Empowered with Reliable PV Genset Solution",
    date: "October 6, 2025",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Healthcare"
  },
  {
    name: "FC College",
    type: "College",
    description: "Inspiring Excellence Since 1864",
    date: "October 4, 2025",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Gift University",
    type: "University",
    description: "Empowering Future Leaders",
    date: "October 4, 2025",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "ARY Public School & College",
    type: "School & College",
    description: "Nurturing Bright Futures",
    date: "October 3, 2025",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "National University of Modern Languages",
    type: "University",
    description: "Excellence in Language Education",
    date: "October 3, 2025",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Air University",
    type: "University",
    description: "Partnering for Innovation with Air University",
    date: "August 22, 2025",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "Riphah International University",
    type: "University",
    description: "Inspiring Growth with Riphah International University",
    date: "August 22, 2025",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Education"
  },
  {
    name: "NewTech Solution",
    type: "Technology Company",
    description: "Driving Innovation with NewTech Solution",
    date: "August 22, 2025",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    category: "Technology"
  }
];

const categories = ["All", "Education", "Healthcare", "Technology"];

export default function Clients() {
  return (
    <div className="min-h-screen py-20" data-testid="clients-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Our Valued Clients"
          subtitle="Powering Pakistan's leading institutions with reliable solar energy solutions. From universities to hospitals, we've helped organizations achieve energy independence."
        />

        {/* Category Filters */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Badge 
                key={category} 
                variant="outline" 
                className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid={`category-filter-${category.toLowerCase()}`}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center" data-testid="stat-total-projects">
            <div className="text-4xl font-display font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Projects Completed</div>
          </div>
          <div className="text-center" data-testid="stat-universities">
            <div className="text-4xl font-display font-bold text-secondary mb-2">50+</div>
            <div className="text-muted-foreground">Universities</div>
          </div>
          <div className="text-center" data-testid="stat-hospitals">
            <div className="text-4xl font-display font-bold text-accent mb-2">25+</div>
            <div className="text-muted-foreground">Hospitals</div>
          </div>
          <div className="text-center" data-testid="stat-schools">
            <div className="text-4xl font-display font-bold text-primary mb-2">200+</div>
            <div className="text-muted-foreground">Schools</div>
          </div>
        </div>

        {/* Clients Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {clients.map((client, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover-lift border border-border" data-testid={`client-card-${index}`}>
              <div className="relative">
                <img 
                  src={client.image} 
                  alt={client.name} 
                  className="w-full h-40 object-cover" 
                />
                <Badge 
                  className={`absolute top-3 right-3 text-xs ${
                    client.category === 'Education' ? 'bg-secondary text-secondary-foreground' : 
                    client.category === 'Healthcare' ? 'bg-accent text-accent-foreground' : 
                    'bg-primary text-primary-foreground'
                  }`}
                  data-testid={`client-category-${index}`}
                >
                  {client.category}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground" data-testid={`client-type-${index}`}>
                    {client.type}
                  </span>
                  <span className="text-xs text-muted-foreground" data-testid={`client-date-${index}`}>
                    {client.date}
                  </span>
                </div>
                <h3 className="text-sm font-display font-bold text-foreground mb-2 line-clamp-2" data-testid={`client-name-${index}`}>
                  {client.name}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2" data-testid={`client-description-${index}`}>
                  {client.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-12 mb-16">
          <SectionHeader 
            title="What Our Clients Say"
            subtitle="Hear from institutions we've partnered with across Pakistan"
            centered={true}
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6" data-testid="testimonial-1">
              <p className="text-muted-foreground mb-4 italic">
                "Energy Live provided us with an exceptional solar solution that has significantly reduced our electricity costs while maintaining reliable power supply for our medical facilities."
              </p>
              <div className="font-semibold text-foreground">Dr. Ahmed Hassan</div>
              <div className="text-sm text-muted-foreground">Director, Indus Hospital</div>
            </Card>
            
            <Card className="p-6" data-testid="testimonial-2">
              <p className="text-muted-foreground mb-4 italic">
                "The PV Genset Controller system has been a game-changer for our campus. The seamless integration and monitoring capabilities are outstanding."
              </p>
              <div className="font-semibold text-foreground">Prof. Dr. Muhammad Ali</div>
              <div className="text-sm text-muted-foreground">Vice Chancellor, University of Agriculture</div>
            </Card>
            
            <Card className="p-6" data-testid="testimonial-3">
              <p className="text-muted-foreground mb-4 italic">
                "Professional service, quality equipment, and excellent after-sales support. Energy Live has been our trusted partner for multiple projects."
              </p>
              <div className="font-semibold text-foreground">Engr. Sarah Khan</div>
              <div className="text-sm text-muted-foreground">Facilities Manager, Air University</div>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl p-12 shadow-lg">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4" data-testid="join-clients-title">
            Join Our Growing List of Satisfied Clients
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="join-clients-description">
            Ready to transform your energy infrastructure? Contact us today to discuss how we can help your institution achieve energy independence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold text-lg shadow-lg transition-colors"
              data-testid="get-consultation-btn"
            >
              Get Free Consultation
            </a>
            <a 
              href="https://wa.me/923124752852" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg font-semibold text-lg shadow-lg transition-colors"
              data-testid="whatsapp-contact-btn"
            >
              WhatsApp: +92 312 4752852
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
