import { Link } from "wouter";
import { Zap, Facebook, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary to-primary/90 text-white py-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold" data-testid="footer-company-name">Energy Live</h3>
                <p className="text-sm text-white/80" data-testid="footer-tagline">Engineering Beyond Limits</p>
              </div>
            </div>
            <p className="text-white/80 mb-6" data-testid="footer-description">
              Leading provider of cost-effective solar solutions in Pakistan. Innovating energy management systems for a sustainable future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6" data-testid="footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/80 hover:text-white transition-colors" data-testid="footer-link-home">Home</Link></li>
              <li><Link href="/services" className="text-white/80 hover:text-white transition-colors" data-testid="footer-link-services">Services</Link></li>
              <li><Link href="/products" className="text-white/80 hover:text-white transition-colors" data-testid="footer-link-products">Products</Link></li>
              <li><Link href="/clients" className="text-white/80 hover:text-white transition-colors" data-testid="footer-link-clients">Our Clients</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors" data-testid="footer-link-about">About Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6" data-testid="footer-services-title">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="/services#pv-genset" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-pv-genset">PV Genset Controller</a></li>
              <li><a href="/services#bms" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-bms">Battery Management System</a></li>
              <li><a href="/services#cloud-om" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-cloud-om">Cloud-Based O&M</a></li>
              <li><a href="/services#all-in-one" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-all-in-one">All-in-One Li-ion Solution</a></li>
              <li><a href="/services#thermal" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-thermal">Thermal Imaging</a></li>
              <li><a href="/services#monitoring" className="text-white/80 hover:text-white transition-colors" data-testid="footer-service-monitoring">Solar Monitoring</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6" data-testid="footer-contact-title">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-white/80" data-testid="footer-address">Lahore, Pakistan</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <a href="tel:+923124752852" className="text-white/80 hover:text-white transition-colors" data-testid="footer-phone">+92 312 4752852</a>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@energylive.pk" className="text-white/80 hover:text-white transition-colors" data-testid="footer-email">info@energylive.pk</a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
                <div className="text-white/80" data-testid="footer-hours">
                  <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/80 text-sm mb-4 md:mb-0" data-testid="footer-copyright">
              © 2025 Energy Live. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="footer-privacy">Privacy Policy</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="footer-terms">Terms of Service</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors" data-testid="footer-cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
