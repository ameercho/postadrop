import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

const uaeCities = [
  "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Fujairah", "Ras Al Khaimah", "Umm Al Quwain"
];

const destinationCountries = {
  "Pakistan": ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Rawalpindi", "Peshawar", "Multan"],
  "India": ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"]
};

export const PriceQuoteForm = () => {
  const [fromCity, setFromCity] = useState("");
  const [toCountry, setToCountry] = useState("");
  const [toCity, setToCity] = useState("");
  const [serviceType, setServiceType] = useState("");
  const navigate = useNavigate();

  const handleGetPrice = () => {
    if (fromCity && toCountry && toCity && serviceType) {
      navigate("/pricing", {
        state: {
          from: fromCity,
          to: `${toCity}, ${toCountry}`,
          service: serviceType
        }
      });
    }
  };

  return (
    <Card className="shadow-elegant">
      <CardHeader>
        <CardTitle className="text-2xl">Get International Shipping Quote</CardTitle>
        <CardDescription>
          Send documents from UAE to Pakistan and India
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">From (UAE City)</label>
            <Select value={fromCity} onValueChange={setFromCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select UAE city" />
              </SelectTrigger>
              <SelectContent>
                {uaeCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">To (Country)</label>
            <Select value={toCountry} onValueChange={(value) => {
              setToCountry(value);
              setToCity("");
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Select destination country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pakistan">Pakistan</SelectItem>
                <SelectItem value="India">India</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {toCountry && (
          <div>
            <label className="block text-sm font-medium mb-2">To (City)</label>
            <Select value={toCity} onValueChange={setToCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select destination city" />
              </SelectTrigger>
              <SelectContent>
                {destinationCountries[toCountry as keyof typeof destinationCountries]?.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-2">Service Type</label>
          <Select value={serviceType} onValueChange={setServiceType}>
            <SelectTrigger>
              <SelectValue placeholder="Select service type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="express">Express (3-5 days)</SelectItem>
              <SelectItem value="standard">Standard (7-10 days)</SelectItem>
              <SelectItem value="economy">Economy (10-15 days)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          variant="hero" 
          size="lg" 
          className="w-full"
          onClick={handleGetPrice}
          disabled={!fromCity || !toCountry || !toCity || !serviceType}
        >
          Get Price Quote
        </Button>
      </CardContent>
    </Card>
  );
};