import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Reach } from "@/components/site/Reach";
import { Audience } from "@/components/site/Audience";
import { Portfolio } from "@/components/site/Portfolio";
import { Brands } from "@/components/site/Brands";
import { Services } from "@/components/site/Services";
import { Policy } from "@/components/site/Policy";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export default function MediaKitPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Reach />
        <Audience />
        <Portfolio />
        <Brands />
        <Services />
        <Policy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
