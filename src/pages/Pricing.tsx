import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Package, Clock, Shield, ArrowLeft, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LocationState {
  from: string;
  to: string;
  service: string;
}

const Pricing = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    senderName: "",
    senderPhone: "",
    pickupAddress: "",
    receiverName: "",
    receiverPhone: "",
    deliveryAddress: "",
    documentType: "",
    specialInstructions: ""
  });

  const state = location.state as LocationState;
  
  if (!state) {
    navigate("/");
    return null;
  }

  // Simple pricing logic
  const basePrice = {
    express: 150,
    standard: 100,
    economy: 75
  };

  const price = basePrice[state.service as keyof typeof basePrice] || 100;

  const handleBookOrder = () => {
    // Simple email simulation - in production, you'd connect to Supabase
    const emailData = {
      from: state.from,
      to: state.to,
      service: state.service,
      price: price,
      ...formData
    };
    
    console.log("Booking order:", emailData);
    toast({
      title: "Order Booked Successfully!",
      description: "We'll contact you within 30 minutes to confirm pickup details.",
    });
    
    // Reset form and navigate back
    setTimeout(() => {
      navigate("/");
    }, 2000);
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
          <Button variant="outline" onClick={() => navigate("/")} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">Shipping Quote</h1>
            <div className="bg-gradient-subtle p-4 rounded-lg">
              <p className="text-lg">
                <span className="font-semibold">Route:</span> {state.from} → {state.to}
              </p>
              <p className="text-lg">
                <span className="font-semibold">Service:</span> {state.service.charAt(0).toUpperCase() + state.service.slice(1)}
              </p>
            </div>
          </div>

          {!showBookingForm ? (
            <>
              {/* Pricing Card */}
              <Card className="shadow-elegant mb-8">
                <CardHeader className="text-center">
                  <CardTitle className="text-4xl text-primary mb-2">AED {price}</CardTitle>
                  <CardDescription className="text-lg">
                    {state.service.charAt(0).toUpperCase() + state.service.slice(1)} Delivery
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="text-center">
                      <Clock className="h-12 w-12 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Delivery Time</h3>
                      <p className="text-sm text-muted-foreground">
                        {state.service === 'express' ? '3-5 days' : 
                         state.service === 'standard' ? '7-10 days' : '10-15 days'}
                      </p>
                    </div>
                    <div className="text-center">
                      <Shield className="h-12 w-12 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Insurance</h3>
                      <p className="text-sm text-muted-foreground">Up to AED 1,000 coverage</p>
                    </div>
                    <div className="text-center">
                      <CheckCircle className="h-12 w-12 text-primary mx-auto mb-2" />
                      <h3 className="font-semibold mb-1">Tracking</h3>
                      <p className="text-sm text-muted-foreground">Real-time updates</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      variant="hero" 
                      size="lg" 
                      className="flex-1"
                      onClick={() => setShowBookingForm(true)}
                    >
                      Book This Order
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="flex-1"
                      onClick={() => window.open('tel:+971-4-XXX-XXXX')}
                    >
                      Contact Us
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* Booking Form */}
              <Card className="shadow-elegant">
                <CardHeader>
                  <CardTitle className="text-2xl">Book Your Order</CardTitle>
                  <CardDescription>
                    Fill in the pickup and delivery details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Sender Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Sender Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Sender Name</label>
                        <Input
                          value={formData.senderName}
                          onChange={(e) => setFormData({...formData, senderName: e.target.value})}
                          placeholder="Full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Phone Number</label>
                        <Input
                          value={formData.senderPhone}
                          onChange={(e) => setFormData({...formData, senderPhone: e.target.value})}
                          placeholder="+971 XX XXX XXXX"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-sm font-medium mb-1">Pickup Address</label>
                      <Textarea
                        value={formData.pickupAddress}
                        onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
                        placeholder="Complete pickup address with building, area, and landmarks"
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Receiver Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Receiver Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Receiver Name</label>
                        <Input
                          value={formData.receiverName}
                          onChange={(e) => setFormData({...formData, receiverName: e.target.value})}
                          placeholder="Full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Phone Number</label>
                        <Input
                          value={formData.receiverPhone}
                          onChange={(e) => setFormData({...formData, receiverPhone: e.target.value})}
                          placeholder="Country code + number"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-sm font-medium mb-1">Delivery Address</label>
                      <Textarea
                        value={formData.deliveryAddress}
                        onChange={(e) => setFormData({...formData, deliveryAddress: e.target.value})}
                        placeholder="Complete delivery address"
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Document Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Document Details</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Document Type</label>
                        <Input
                          value={formData.documentType}
                          onChange={(e) => setFormData({...formData, documentType: e.target.value})}
                          placeholder="e.g., Legal documents, certificates, contracts"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Special Instructions (Optional)</label>
                        <Textarea
                          value={formData.specialInstructions}
                          onChange={(e) => setFormData({...formData, specialInstructions: e.target.value})}
                          placeholder="Any special handling instructions"
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1"
                      onClick={() => setShowBookingForm(false)}
                    >
                      Back to Quote
                    </Button>
                    <Button
                      variant="hero"
                      size="lg"
                      className="flex-1"
                      onClick={handleBookOrder}
                      disabled={!formData.senderName || !formData.senderPhone || !formData.pickupAddress || 
                               !formData.receiverName || !formData.receiverPhone || !formData.deliveryAddress}
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pricing;