import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a 
      href="https://wa.me/923124752852" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group animate-pulse-scale"
      data-testid="whatsapp-float"
    >
      <div className="w-16 h-16 bg-accent rounded-full shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
        <MessageCircle className="w-9 h-9 text-accent-foreground" />
      </div>
    </a>
  );
}
