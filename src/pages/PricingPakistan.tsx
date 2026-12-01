import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import NotFound from "./NotFound";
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
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const from = searchParams.get("from") ?? "";
  const [submitting, setSubmitting] = useState(false);
  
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
    notes: "",
    website: "" // honeypot, hidden from users
  });
  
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

  const valid = country === "pakistan" || country === "india";
  useEffect(() => {
    if (!valid) return;
    const name = country!.charAt(0).toUpperCase() + country!.slice(1);
    document.title = `Send Documents from UAE to ${name} | PostaDrop`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://postadrop.com/pricing/${country}`);
  }, [country, valid]);
  if (!valid) return <NotFound />;
  const countryName = country!.charAt(0).toUpperCase() + country!.slice(1);
  const prices = priceData[country as "pakistan" | "india"];
  const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
  const phoneOk = (p: string) => /^\+?[0-9\s\-()]{7,20}$/.test(p);
  const formValid =
    bookingData.senderName && bookingData.pickupAddress && bookingData.receiverName && bookingData.deliveryAddress &&
    emailOk(bookingData.senderEmail) && phoneOk(bookingData.senderPhone) && phoneOk(bookingData.receiverPhone) &&
    (!bookingData.receiverEmail || emailOk(bookingData.receiverEmail));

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

    setSubmitting(true);
    try {
      const response = await supabase.functions.invoke('send-booking-confirmation', {
        body: {
          service: selectedService.name,
          toCountry: country,
          fromCity: from,
          senderName: bookingData.senderName,
          senderEmail: bookingData.senderEmail,
          senderPhone: bookingData.senderPhone,
          senderAddress: bookingData.pickupAddress,
          receiverName: bookingData.receiverName,
          receiverEmail: bookingData.receiverEmail,
          receiverPhone: bookingData.receiverPhone,
          receiverAddress: bookingData.deliveryAddress,
          notes: bookingData.notes,
          website: bookingData.website,
        }
      });

      if (response.error || !response.data?.success) {
        throw response.error ?? new Error(response.data?.error);
      }

      toast({
        title: "Order Booked Successfully!",
        description: `Reference ${response.data.reference}. We'll contact you within 2 hours.`,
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
        notes: "",
        website: ""
      });
    } catch (error: any) {
      toast({
        title: "Booking Error",
        description: "There was an issue processing your booking. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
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
          <Button variant="outline" asChild>
            <Link to="/">Back to Home</Link>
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
              {from ? `From ${from} to ${countryName}` : `From the UAE to ${countryName}`}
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
                      placeholder="Sender Name" aria-label="Sender name" autoComplete="name"
                      value={bookingData.senderName}
                      onChange={(e) => setBookingData({...bookingData, senderName: e.target.value})}
                    />
                    <Input
                      placeholder="Sender Email" aria-label="Sender email" autoComplete="email"
                      type="email"
                      value={bookingData.senderEmail}
                      onChange={(e) => setBookingData({...bookingData, senderEmail: e.target.value})}
                    />
                    <Input
                      placeholder="Sender Phone" aria-label="Sender phone" type="tel" autoComplete="tel"
                      value={bookingData.senderPhone}
                      onChange={(e) => setBookingData({...bookingData, senderPhone: e.target.value})}
                    />
                    <Textarea
                      placeholder="Pickup Address" aria-label="Pickup address"
                      value={bookingData.pickupAddress}
                      onChange={(e) => setBookingData({...bookingData, pickupAddress: e.target.value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Receiver Details</h3>
                    <Input
                      placeholder="Receiver Name" aria-label="Receiver name"
                      value={bookingData.receiverName}
                      onChange={(e) => setBookingData({...bookingData, receiverName: e.target.value})}
                    />
                    <Input
                      placeholder="Receiver Email (optional)" aria-label="Receiver email"
                      type="email"
                      value={bookingData.receiverEmail}
                      onChange={(e) => setBookingData({...bookingData, receiverEmail: e.target.value})}
                    />
                    <Input
                      placeholder="Receiver Phone" aria-label="Receiver phone" type="tel"
                      value={bookingData.receiverPhone}
                      onChange={(e) => setBookingData({...bookingData, receiverPhone: e.target.value})}
                    />
                    <Textarea
                      placeholder="Delivery Address" aria-label="Delivery address"
                      value={bookingData.deliveryAddress}
                      onChange={(e) => setBookingData({...bookingData, deliveryAddress: e.target.value})}
                    />
                  </div>
                </div>

                <input
                  type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                  className="hidden" value={bookingData.website}
                  onChange={(e) => setBookingData({...bookingData, website: e.target.value})}
                />
                <Textarea
                  placeholder="Additional Notes (Optional)" aria-label="Additional notes"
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
                    disabled={!formValid || submitting}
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