import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingData {
  service: string;
  price: string;
  fromCity: string;
  toCountry: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverEmail: string;
  receiverPhone: string;
  receiverAddress: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const bookingData: BookingData = await req.json();
    console.log("Processing booking confirmation email:", bookingData);

    // Send confirmation email to sender
    const senderEmailResponse = await resend.emails.send({
      from: "Mars Express <info@cs.marsexpress.ae>",
      to: [bookingData.senderEmail],
      subject: "Booking Confirmation - PostaDrop International Shipping",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Booking Confirmation</h1>
          <p>Dear ${bookingData.senderName},</p>
          
          <p>Thank you for choosing PostaDrop for your international shipping needs. Your booking has been confirmed!</p>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #374151; margin-top: 0;">Booking Details</h2>
            <p><strong>Service:</strong> ${bookingData.service}</p>
            <p><strong>Price:</strong> ${bookingData.price}</p>
            <p><strong>Route:</strong> ${bookingData.fromCity} to ${bookingData.toCountry}</p>
          </div>
          
          <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Sender Information</h3>
            <p><strong>Name:</strong> ${bookingData.senderName}</p>
            <p><strong>Phone:</strong> ${bookingData.senderPhone}</p>
            <p><strong>Address:</strong> ${bookingData.senderAddress}</p>
          </div>
          
          <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Receiver Information</h3>
            <p><strong>Name:</strong> ${bookingData.receiverName}</p>
            <p><strong>Phone:</strong> ${bookingData.receiverPhone}</p>
            <p><strong>Address:</strong> ${bookingData.receiverAddress}</p>
          </div>
          
          <p>Our team will contact you shortly to arrange pickup and provide tracking information.</p>
          
          <p>For any questions, please contact us:</p>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/971554948975">+971 55 494 8975</a></li>
            <li>Email: info@postadrop.com</li>
          </ul>
          
          <p>Best regards,<br>The PostaDrop Team</p>
        </div>
      `,
    });

    // Send notification email to PostaDrop team
    const adminEmailResponse = await resend.emails.send({
      from: "Mars Express <info@cs.marsexpress.ae>",
      to: ["admin@postadrop.com"],
      subject: `New Booking: ${bookingData.fromCity} to ${bookingData.toCountry}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #dc2626;">New Booking Alert</h1>
          
          <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #374151; margin-top: 0;">Booking Details</h2>
            <p><strong>Service:</strong> ${bookingData.service}</p>
            <p><strong>Price:</strong> ${bookingData.price}</p>
            <p><strong>Route:</strong> ${bookingData.fromCity} to ${bookingData.toCountry}</p>
          </div>
          
          <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Sender Information</h3>
            <p><strong>Name:</strong> ${bookingData.senderName}</p>
            <p><strong>Email:</strong> ${bookingData.senderEmail}</p>
            <p><strong>Phone:</strong> ${bookingData.senderPhone}</p>
            <p><strong>Address:</strong> ${bookingData.senderAddress}</p>
          </div>
          
          <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Receiver Information</h3>
            <p><strong>Name:</strong> ${bookingData.receiverName}</p>
            <p><strong>Email:</strong> ${bookingData.receiverEmail}</p>
            <p><strong>Phone:</strong> ${bookingData.receiverPhone}</p>
            <p><strong>Address:</strong> ${bookingData.receiverAddress}</p>
          </div>
          
          <p><strong>Action Required:</strong> Contact the sender to arrange pickup and provide tracking information.</p>
        </div>
      `,
    });

    console.log("Emails sent successfully:", { senderEmailResponse, adminEmailResponse });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Booking confirmation emails sent successfully" 
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-booking-confirmation function:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);