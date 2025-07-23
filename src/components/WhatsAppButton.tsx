import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  className?: string;
  variant?: "fixed" | "inline";
  size?: "sm" | "default" | "lg";
}

const WhatsAppButton = ({ 
  phoneNumber = "971554948975",
  message = "Hi! I'd like to inquire about your courier services.",
  className = "",
  variant = "inline",
  size = "default"
}: WhatsAppButtonProps) => {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (variant === "fixed") {
    return (
      <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
        <Button
          onClick={handleWhatsAppClick}
          size="icon"
          className="h-14 w-14 rounded-full bg-whatsapp hover:bg-whatsapp/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="sr-only">Chat on WhatsApp</span>
        </Button>
      </div>
    );
  }

  return (
    <Button
      onClick={handleWhatsAppClick}
      size={size}
      className={`bg-whatsapp hover:bg-whatsapp/90 text-white ${className}`}
    >
      <MessageCircle className="h-4 w-4 mr-2" />
      WhatsApp Us
    </Button>
  );
};

export default WhatsAppButton;