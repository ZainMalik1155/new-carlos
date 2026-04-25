import { Phone } from "lucide-react";

const StickyCallButton = () => (
  <a
    href="tel:7472497802"
    className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground rounded-full p-4 shadow-lg hover:bg-accent transition-colors animate-bounce hover:animate-none"
  >
    <Phone className="w-6 h-6" />
  </a>
);

export default StickyCallButton;
