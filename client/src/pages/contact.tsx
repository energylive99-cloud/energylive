import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/section-header";
import QuoteForm from "@/components/forms/quote-form";
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  ArrowRight
} from "lucide-react";

const contactInfo = [
  {
    icon: <MessageCircle className="w-6 h-6 text-accent" />,
    title: "WhatsApp",
    value: "+92 312 4752852",
    link: "https://wa.me/923124752852",
    description: "Available 24/7 for instant support"
  },
  {
    icon: <Mail className="w-6 h-6 text-primary" />,
    title: "Email",
    value: "info@energylive.pk",
    link: "mailto:info@energylive.pk",
    description: "Get detailed responses within 24 hours"
  },
  {
    icon: <Phone className="w-6 h-6 text-secondary" />,
    title: "Phone",
    value: "+92 312 4752852",
    link: "tel:+923124752852",
    description: "Direct line for urgent inquiries"
  },
  {
    icon: <MapPin className="w-6 h-6 text-accent" />,
    title: "Location",
    value: "Tauheed Gardens, Thokar Bypass , Lahore, Pakistan",
    link: "#",
    description: "Serving clients nationwide"
  }
];

export default function Contact() {
  return (
    <div className="min-h-screen py-20" data-testid="contact-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Request a Free Quote"
          subtitle="Get a customized solar energy solution tailored to your needs. Our experts will contact you within 24 hours."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Quote Form */}
          <div>
            <QuoteForm />
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-6" data-testid="contact-info-title">
                Get in Touch
              </h3>
              <p className="text-muted-foreground mb-8" data-testid="contact-info-description">
                Our team of solar energy experts is ready to help you find the perfect solution for your needs. Contact us today for a free consultation.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start" data-testid={`contact-method-${index}`}>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-1" data-testid={`contact-title-${index}`}>
                      {info.title}
                    </h4>
                    <a 
                      href={info.link} 
                      className="text-muted-foreground hover:text-primary transition-colors mb-1 block"
                      data-testid={`contact-value-${index}`}
                      {...(info.link.startsWith('http') ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {info.value}
                    </a>
                    <p className="text-sm text-muted-foreground" data-testid={`contact-description-${index}`}>
                      {info.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Office Hours */}
              <div className="flex items-start" data-testid="office-hours">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-1">Office Hours</h4>
                  <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-8 border-t border-border">
              <h4 className="text-lg font-semibold text-foreground mb-4" data-testid="quick-actions-title">
                Quick Actions
              </h4>
              <div className="flex flex-wrap gap-3">
                <Button 
                  asChild 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="quick-whatsapp"
                >
                  <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
                <Button 
                  asChild 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="quick-call"
                >
                  <a href="tel:+923124752852">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-12 mb-16">
          <SectionHeader 
            title="Why Choose Energy Live?"
            subtitle="Trusted by 500+ institutions across Pakistan for reliable solar solutions"
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="benefit-1">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-3">Fast Response</h4>
              <p className="text-muted-foreground">
                Get quotes within 24 hours and project completion in record time with our experienced team.
              </p>
            </div>
            
            <div className="text-center" data-testid="benefit-2">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-3">Local Expertise</h4>
              <p className="text-muted-foreground">
                Deep understanding of Pakistani market conditions and customized solutions for local requirements.
              </p>
            </div>
            
            <div className="text-center" data-testid="benefit-3">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-xl font-display font-bold text-foreground mb-3">24/7 Support</h4>
              <p className="text-muted-foreground">
                Round-the-clock monitoring and support through our cloud-based O&M system with SOS provision.
              </p>
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-white rounded-2xl p-12 shadow-lg">
          <h2 className="text-3xl font-display font-bold text-foreground mb-8 text-center" data-testid="service-areas-title">
            We Serve All Major Cities in Pakistan
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 text-center">
            {[
              "Lahore", "Karachi", "Islamabad", "Faisalabad", "Rawalpindi", "Multan",
              "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Bahawalpur", "Sargodha"
            ].map((city, index) => (
              <div 
                key={index} 
                className="p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                data-testid={`service-city-${index}`}
              >
                <p className="font-semibold text-foreground">{city}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-6">
              Not in your city? We provide nationwide coverage for large projects. Contact us to discuss your requirements.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              data-testid="nationwide-contact"
            >
              <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                Contact for Nationwide Service
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
