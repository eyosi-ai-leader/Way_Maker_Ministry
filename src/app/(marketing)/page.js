// src/app/(marketing)/page.js
import Hero from "@/features/marketing/components/Hero";
import Marquee from "@/features/marketing/components/Marquee";
import About from "@/features/marketing/components/About";
import Consulting from "@/features/marketing/components/Consulting";
import Resources from "@/features/marketing/components/Resources";
import Hub from "@/features/marketing/components/Hub";
import Gallery from "@/features/marketing/components/Gallery";
import Approach from "@/features/marketing/components/Approach";
import Partners from "@/features/marketing/components/Partners";
import Contact from "@/features/marketing/components/Contact";
import Chatbot from "@/features/marketing/Chatbot_AI/Chatbot/Chatbot";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Consulting />
      <Resources />
      <Hub />
      <Chatbot />
      <Gallery />
      <Approach />
      <Partners />
      <Contact />
    </>
  );
}