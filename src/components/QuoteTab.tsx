import { Link } from "react-router-dom";

const QuoteTab = () => (
  <Link
    to="/contact"
    className="fixed right-0 top-1/2 -translate-y-1/2 z-50 bg-primary hover:bg-accent text-primary-foreground font-heading font-bold text-sm tracking-wider px-3 py-6 rounded-l-lg shadow-xl transition-colors"
    style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
  >
    Instant Roof Quote
  </Link>
);

export default QuoteTab;
