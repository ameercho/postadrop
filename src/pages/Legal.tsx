import { useEffect } from "react";
import { Link } from "react-router-dom";

const pages = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["Who we are", "PostaDrop is an international document shipping service based in the United Arab Emirates. Contact: info@postadrop.com, WhatsApp +971 55 494 8975."],
      ["What we collect", "When you book a shipment we collect the sender and receiver names, phone numbers, addresses, the sender's email (and the receiver's if you provide it), and any notes you add. We also collect basic website analytics through Google Analytics."],
      ["Why we use it", "We use your details only to arrange pickup and delivery, to contact you about your booking, and to send booking emails. We do not sell your data."],
      ["Who sees it", "Your details are shared with the courier carrier that delivers your shipment, and with our service providers that host the website and send email (Supabase and Resend). We share nothing else unless the law requires it."],
      ["How long we keep it", "We keep booking records for as long as needed for delivery, support and accounting, then delete or anonymise them."],
      ["Your choices", "Email info@postadrop.com to ask for a copy of your data, a correction, or deletion."],
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      ["Service", "PostaDrop arranges the pickup and international delivery of documents from the UAE using third-party courier carriers. PostaDrop is an independent service and is not affiliated with those carriers."],
      ["Prices", "Prices shown are in AED and depend on the destination and service. We confirm the final price when we contact you to arrange pickup. A booking request is not a confirmed shipment until we confirm it."],
      ["What you may ship", "Documents only. You must not send prohibited or illegal items. We may refuse or cancel any shipment that breaks the law or carrier rules."],
      ["Delivery times", "Delivery times are estimates and can change because of customs, weather or carrier delays."],
      ["Liability", "We are responsible for arranging delivery with the carrier. Any compensation for loss or damage is limited to the carrier's terms and the cover we confirm with you in writing."],
      ["Contact", "info@postadrop.com, WhatsApp +971 55 494 8975."],
    ],
  },
};

const Legal = ({ page }: { page: keyof typeof pages }) => {
  const { title, sections } = pages[page];
  useEffect(() => {
    document.title = `${title} | PostaDrop`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://postadrop.com/${page}`);
  }, [title, page]);
  return (
    <main className="container mx-auto px-4 py-12 max-w-3xl">
      <Link to="/" className="text-primary underline">&larr; PostaDrop home</Link>
      <h1 className="text-4xl font-bold mt-6 mb-8">{title}</h1>
      {sections.map(([h, p]) => (
        <section key={h} className="mb-6">
          <h2 className="text-xl font-semibold mb-2">{h}</h2>
          <p className="text-muted-foreground">{p}</p>
        </section>
      ))}
    </main>
  );
};

export default Legal;
