import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import StickyCallButton from "./StickyCallButton";
import QuoteTab from "./QuoteTab";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
    <StickyCallButton />
    <QuoteTab />
  </div>
);

export default Layout;
