import { useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Package, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import WhatsAppButton from "@/components/WhatsAppButton";
import { supabase } from "@/integrations/supabase/client";

const PricingPakistan = () => {
  const { country } = useParams();
  const location = useLocation();
  const { toast } = useToast();
  const { from } = location.state || {};
  
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedService, setSelectedService] = useState<{
    name: string;
    price: number;
    days: string;
  } | null>(null);
  const [bookingData, setBookingData] = useState({
    senderName: "",
    senderEmail: "",
    senderPhone: "",
    pickupAddress: "",
    receiverName: "",
    receiverEmail: "",
    receiverPhone: "",
    deliveryAddress: "",
    notes: ""
  });

  const countryName = country?.charAt(0).toUpperCase() + country?.slice(1);
  
  const priceData = {
    pakistan: {
      express: { price: 140, days: "2-4 business days" },
      standard: { price: 91, days: "3-5 business days" },
      economy: { price: 70, days: "5-10 business days" }
    },
    india: {
      express: { price: 140, days: "2-4 business days" },
      standard: { price: 91, days: "3-5 business days" },
      economy: { price: 70, days: "5-10 business days" },
    }
  };

  const prices = priceData[country as keyof typeof priceData] || priceData.pakistan;

  const handleSelectService = (serviceName: string, serviceDetails: { price: number; days: string }) => {
    setSelectedService({
      name: serviceName,
      price: serviceDetails.price,
      days: serviceDetails.days
    });
    setShowBookingForm(true);
  };

  const handleBookOrder = async () => {
    if (!selectedService) {
      toast({
        title: "Service Selection Required",
        description: "Please select a service before booking.",
        variant: "destructive",
      });
      return;
    }

    try {
      console.log("Processing booking:", bookingData, selectedService);
      
      const emailData = {
        service: selectedService.name.charAt(0).toUpperCase() + selectedService.name.slice(1),
        price: `AED ${selectedService.price}`,
        fromCity: from || "",
        toCountry: countryName || "",
        senderName: bookingData.senderName,
        senderEmail: bookingData.senderEmail,
        senderPhone: bookingData.senderPhone,
        senderAddress: bookingData.pickupAddress,
        receiverName: bookingData.receiverName,
        receiverEmail: bookingData.receiverEmail,
        receiverPhone: bookingData.receiverPhone,
        receiverAddress: bookingData.deliveryAddress,
      };

      // Send confirmation emails
      const response = await supabase.functions.invoke('send-booking-confirmation', {
        body: emailData
      });

      if (response.error) {
        throw response.error;
      }

      toast({
        title: "Order Booked Successfully!",
        description: "Confirmation emails have been sent. We'll contact you within 2 hours.",
      });
      
      setShowBookingForm(false);
      setBookingData({
        senderName: "",
        senderEmail: "",
        senderPhone: "",
        pickupAddress: "",
        receiverName: "",
        receiverEmail: "",
        receiverPhone: "",
        deliveryAddress: "",
        notes: ""
      });
    } catch (error: any) {
      console.error("Error booking order:", error);
      toast({
        title: "Booking Error",
        description: "There was an issue processing your booking. Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-subtle backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">PostaDrop</span>
          </div>
          <Button variant="outline" onClick={() => window.history.back()}>
            Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Document Shipping to {countryName}
            </h1>
            <p className="text-xl text-muted-foreground">
              From {from} to {countryName}
            </p>
          </div>

          {!showBookingForm ? (
            <>
              {/* Pricing Options */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {Object.entries(prices).map(([service, details]) => (
                  <Card key={service} className="shadow-elegant hover:shadow-glow transition-all">
                    <CardHeader className="text-center">
                      <CardTitle className="text-xl capitalize">{service}</CardTitle>
                      <CardDescription>{details.days}</CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="text-3xl font-bold text-primary mb-4">
                        AED {details.price}
                      </div>
                      <Button 
                        variant="hero" 
                        className="w-full"
                        onClick={() => handleSelectService(service, details)}
                      >
                        Select {service.charAt(0).toUpperCase() + service.slice(1)}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Contact Options */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="shadow-elegant">
                  <CardHeader className="text-center">
                    <Phone className="h-12 w-12 mx-auto text-primary mb-4" />
                    <CardTitle>Call to Book</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Speak with our experts for immediate booking between 9am to 6pm
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" size="lg">
                        +971554948975
                      </Button>
                      <WhatsAppButton 
                        size="lg" 
                        className="w-full"
                        message={`Hi! I need to ship documents from ${from} to ${countryName}. Can you help me with the process?`}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-elegant">
                  <CardHeader className="text-center">
                    <Mail className="h-12 w-12 mx-auto text-primary mb-4" />
                    <CardTitle>Email Us</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      Send us your requirements via email
                    </p>
                    <Button variant="outline" size="lg">
                      contact@marsexpress.com
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            // Booking Form
            <Card className="shadow-elegant">
              <CardHeader>
                <CardTitle className="text-2xl">Book Your Order</CardTitle>
                <CardDescription>
                  Fill in the details below and we'll handle the rest
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Sender Details</h3>
                    <Input
                      placeholder="Sender Name"
                      value={bookingData.senderName}
                      onChange={(e) => setBookingData({...bookingData, senderName: e.target.value})}
                    />
                    <Input
                      placeholder="Sender Email"
                      type="email"
                      value={bookingData.senderEmail}
                      onChange={(e) => setBookingData({...bookingData, senderEmail: e.target.value})}
                    />
                    <Input
                      placeholder="Sender Phone"
                      value={bookingData.senderPhone}
                      onChange={(e) => setBookingData({...bookingData, senderPhone: e.target.value})}
                    />
                    <Textarea
                      placeholder="Pickup Address"
                      value={bookingData.pickupAddress}
                      onChange={(e) => setBookingData({...bookingData, pickupAddress: e.target.value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Receiver Details</h3>
                    <Input
                      placeholder="Receiver Name"
                      value={bookingData.receiverName}
                      onChange={(e) => setBookingData({...bookingData, receiverName: e.target.value})}
                    />
                    <Input
                      placeholder="Receiver Email"
                      type="email"
                      value={bookingData.receiverEmail}
                      onChange={(e) => setBookingData({...bookingData, receiverEmail: e.target.value})}
                    />
                    <Input
                      placeholder="Receiver Phone"
                      value={bookingData.receiverPhone}
                      onChange={(e) => setBookingData({...bookingData, receiverPhone: e.target.value})}
                    />
                    <Textarea
                      placeholder="Delivery Address"
                      value={bookingData.deliveryAddress}
                      onChange={(e) => setBookingData({...bookingData, deliveryAddress: e.target.value})}
                    />
                  </div>
                </div>

                <Textarea
                  placeholder="Additional Notes (Optional)"
                  value={bookingData.notes}
                  onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                />

                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowBookingForm(false)}
                    className="flex-1"
                  >
                    Back to Pricing
                  </Button>
                  <Button 
                    variant="hero" 
                    onClick={handleBookOrder}
                    className="flex-1"
                    disabled={!bookingData.senderName || !bookingData.senderEmail || !bookingData.senderPhone || !bookingData.pickupAddress || !bookingData.receiverName || !bookingData.receiverEmail || !bookingData.deliveryAddress}
                  >
                    Book Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Fixed WhatsApp Button */}
      <WhatsAppButton variant="fixed" />
    </div>
  );
};

export default PricingPakistan;