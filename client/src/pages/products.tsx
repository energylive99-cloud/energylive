import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SectionHeader from "@/components/ui/section-header";
import { 
  Battery, 
  Cpu, 
  Cloud, 
  Zap, 
  Camera, 
  Monitor,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const products = [
  {
    id: "pv-controller",
    name: "PV Genset Controller Pro",
    category: "Power Management",
    icon: <Zap className="w-8 h-8" />,
    price: "Contact for Pricing",
    description: "Professional-grade PV-Genset synchronization controller with advanced load management and zero export capabilities.",
    features: [
      "Intelligent load balancing",
      "Zero export to grid",
      "Multi-source power management",
      "Real-time monitoring dashboard",
      "Weather-based optimization",
      "Remote control capability"
    ],
    specifications: {
      "Power Rating": "Up to 500kW",
      "Input Voltage": "220V-480V AC",
      "Efficiency": ">95%",
      "Communication": "RS485, Ethernet, WiFi",
      "Display": "7-inch touchscreen",
      "Warranty": "5 years"
    },
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "bms-advanced",
    name: "Advanced Battery Management System",
    category: "Energy Storage",
    icon: <Battery className="w-8 h-8" />,
    price: "Contact for Pricing",
    description: "State-of-the-art BMS for lithium-ion battery systems with comprehensive safety features and intelligent cell balancing.",
    features: [
      "Active cell balancing",
      "Temperature monitoring",
      "SOC/SOH estimation",
      "Safety protection protocols",
      "Cloud connectivity",
      "Mobile app integration"
    ],
    specifications: {
      "Battery Types": "Li-ion, LiFePO4",
      "Voltage Range": "12V-800V DC",
      "Current Rating": "Up to 1000A",
      "Cells Supported": "4-16 series",
      "Communication": "CAN, RS485",
      "Operating Temp": "-20°C to +60°C"
    },
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "cloud-platform",
    name: "EnergyLive Cloud Platform",
    category: "Monitoring & Analytics",
    icon: <Cloud className="w-8 h-8" />,
    price: "Subscription Based",
    description: "Comprehensive cloud-based monitoring and management platform supporting multiple inverter brands and energy systems.",
    features: [
      "Multi-brand inverter support",
      "Real-time data visualization",
      "Performance analytics",
      "Alert management",
      "Mobile and web access",
      "API integration"
    ],
    specifications: {
      "Supported Brands": "Huawei, Solis, Fronius, SMA, Growatt",
      "Data Storage": "5+ years historical data",
      "Update Frequency": "Real-time (1-minute intervals)",
      "Users": "Unlimited",
      "API": "RESTful API available",
      "SLA": "99.9% uptime guarantee"
    },
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "all-in-one-system",
    name: "All-in-One Li-ion Energy Solution",
    category: "Complete Systems",
    icon: <Cpu className="w-8 h-8" />,
    price: "Contact for Pricing",
    description: "Integrated energy storage system combining solar charge controller, BMS, inverter, and lithium batteries in one compact unit.",
    features: [
      "Plug-and-play installation",
      "Integrated safety systems",
      "Expandable modular design",
      "Built-in monitoring",
      "Weather-resistant enclosure",
      "Grid-tie capability"
    ],
    specifications: {
      "Power Output": "5kW-50kW",
      "Battery Capacity": "10kWh-200kWh",
      "Inverter Type": "Pure sine wave",
      "Efficiency": ">92%",
      "Dimensions": "Custom configurations",
      "Installation": "Indoor/Outdoor"
    },
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "thermal-camera",
    name: "Professional Thermal Imaging System",
    category: "Diagnostic Tools",
    icon: <Camera className="w-8 h-8" />,
    price: "Contact for Pricing",
    description: "High-resolution thermal imaging system specifically designed for solar panel inspection and maintenance.",
    features: [
      "High-resolution thermal imaging",
      "Automated hotspot detection",
      "Comprehensive reporting",
      "GPS mapping integration",
      "Drone-compatible options",
      "Training and certification"
    ],
    specifications: {
      "Resolution": "640x480 thermal",
      "Temperature Range": "-20°C to +150°C",
      "Accuracy": "±2°C or ±2%",
      "Storage": "Internal + SD card",
      "Connectivity": "WiFi, USB, Bluetooth",
      "Battery Life": "8+ hours operation"
    },
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
  {
    id: "monitoring-hardware",
    name: "Solar Monitoring Hardware Kit",
    category: "Monitoring Devices",
    icon: <Monitor className="w-8 h-8" />,
    price: "Contact for Pricing",
    description: "Complete monitoring hardware solution for solar installations with wireless connectivity and real-time data transmission.",
    features: [
      "Wireless data transmission",
      "Multi-inverter compatibility",
      "Weather station integration",
      "Long-range communication",
      "Easy installation",
      "Cloud data backup"
    ],
    specifications: {
      "Communication": "4G/WiFi/Ethernet",
      "Data Points": "50+ parameters",
      "Update Rate": "30 seconds",
      "Storage": "Local + cloud backup",
      "Power Supply": "Solar powered option",
      "Operating Range": "Up to 10km"
    },
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500"
  },
];

export default function Products() {
  return (
    <div className="min-h-screen py-20" data-testid="products-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Our Solar Energy Products"
          subtitle="Professional-grade equipment and solutions designed for the Pakistani market"
        />

        {/* Product Categories */}
        <div className="mb-16">
          <div className="flex flex-wrap gap-3 justify-center">
            <Badge variant="outline" className="px-4 py-2" data-testid="category-all">All Products</Badge>
            <Badge variant="outline" className="px-4 py-2" data-testid="category-power">Power Management</Badge>
            <Badge variant="outline" className="px-4 py-2" data-testid="category-storage">Energy Storage</Badge>
            <Badge variant="outline" className="px-4 py-2" data-testid="category-monitoring">Monitoring & Analytics</Badge>
            <Badge variant="outline" className="px-4 py-2" data-testid="category-diagnostic">Diagnostic Tools</Badge>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-lg hover-lift" data-testid={`product-${product.id}`}>
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  data-testid={`product-image-${product.id}`}
                />
                <Badge 
                  className="absolute top-4 right-4 bg-primary text-primary-foreground"
                  data-testid={`product-category-${product.id}`}
                >
                  {product.category}
                </Badge>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      {product.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-foreground" data-testid={`product-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <p className="text-lg font-semibold text-accent" data-testid={`product-price-${product.id}`}>
                        {product.price}
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-muted-foreground" data-testid={`product-description-${product.id}`}>
                  {product.description}
                </p>

                {/* Features */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {product.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-start text-sm" data-testid={`product-feature-${product.id}-${index}`}>
                        <CheckCircle className="w-4 h-4 text-secondary mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Specifications */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Specifications:</h4>
                  <div className="space-y-1">
                    {Object.entries(product.specifications).slice(0, 3).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm" data-testid={`product-spec-${product.id}-${key.toLowerCase().replace(/\s+/g, '-')}`}>
                        <span className="text-muted-foreground">{key}:</span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button 
                    asChild 
                    className="flex-1 bg-primary hover:bg-primary/90"
                    data-testid={`product-quote-${product.id}`}
                  >
                    <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                      Get Quote
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    data-testid={`product-details-${product.id}`}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Solutions CTA */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-display font-bold text-foreground mb-4" data-testid="custom-solutions-title">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="custom-solutions-description">
            Our engineering team can develop tailored solutions to meet your specific requirements. From custom control systems to specialized monitoring platforms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              data-testid="custom-consultation"
            >
              <a href="/contact">Request Custom Consultation</a>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              data-testid="custom-whatsapp"
            >
              <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                Discuss on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
