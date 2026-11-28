// src/app/(marketing)/layout.js
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageEffects from "@/components/effects/PageEffects";

export default function MarketingLayout({ children }) {
  return (
    <>
      <Navbar />
      <main id="top">{children}</main>
      <Footer />
      <PageEffects />
    </>
  );
}