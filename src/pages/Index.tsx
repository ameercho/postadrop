import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Shield, Phone, Mail, MapPin, Package, FileText, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import PostaDropHero from "@/components/PostaDropHero";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated Hero Section */}
      <PostaDropHero />

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive document courier solutions tailored for UAE businesses and individuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-elegant hover:shadow-glow transition-all duration-300 border-0">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Document Pickup & Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Professional handling of legal documents, contracts, certificates, and business papers 
                  with relaiable delivery options.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-elegant hover:shadow-glow transition-all duration-300 border-0">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Express Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Urgent document delivery from Dubai, Abu Dhabi, Sharjah, 
                  and other Emirates with real-time tracking.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-elegant hover:shadow-glow transition-all duration-300 border-0">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Secure Handling</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Confidential document handling with signature verification, insurance coverage, 
                  and chain of custody documentation for sensitive materials.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple steps to get your documents delivered</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Book Online", desc: "Schedule pickup via our website or call", icon: Phone },
              { step: "2", title: "Document Pickup", desc: "Our courier collects from your location", icon: Package },
              { step: "3", title: "Secure Transport", desc: "Safe delivery with real-time tracking", icon: Truck },
              { step: "4", title: "Confirmation", desc: "Delivery confirmation with signature", icon: FileText }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="mx-auto w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {item.step}
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent transform translate-x-2" />
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Contact Us</h2>
              <p className="text-xl text-muted-foreground">Ready to deliver your documents? Get in touch today</p>
            </div>
            
            <div className="max-w-2xl mx-auto">
              <div className="mx-auto space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                    <p className="text-muted-foreground">+971554948975</p>
                    <p className="text-muted-foreground">Available between 9am to 6pm for call inquiries</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                    <p className="text-muted-foreground"><a href="mailto:info@postadrop.com">info@postadrop.com</a></p>
                    
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-glow rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Service Areas</h3>
                    <p className="text-muted-foreground">Dubai, Abu Dhabi, Sharjah</p>
                    <p className="text-muted-foreground">Northern Emirates, Ajman, RAK</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-deep text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Package className="h-8 w-8" />
                <span className="text-2xl font-bold">PostaDrop</span>
              </div>
              <p className="text-gray-300">
                Your trusted document courier service across the UAE. Fast, secure, and reliable.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Document Delivery</li>
                <li>Express Service</li>
                <li>Secure Transport</li>
                <li>Legal Documents</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Coverage</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Dubai</li>
                <li>Abu Dhabi</li>
                <li>Sharjah</li>
                <li>Northern Emirates</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>+971554948975</li>
                <li>Between 9am to 6pm for call inquiries</li>
                <li><a href="mailto:info@postadrop.com">info@postadrop.com</a></li>
                <li>
                  <WhatsAppButton 
                    size="sm" 
                    className="mt-2"
                    message="Hi! I'm interested in your courier services. Can you help me with shipping information?"
                  />
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 PostaDrop. All rights reserved. <Link to="/privacy" className="underline ml-2">Privacy Policy</Link> <Link to="/terms" className="underline ml-2">Terms</Link></p>
          </div>
        </div>
      </footer>
      
      {/* Fixed WhatsApp Button */}
      <WhatsAppButton variant="fixed" />
    </div>
  );
};

export default Index;
