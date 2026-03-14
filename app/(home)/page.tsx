import Footer from "@/components/shared/footer";
import Cta from "./_components/cta";
import Features from "./_components/features";
import Hero from "./_components/hero";
import Pricing from "./_components/pricing";

export default function page() {
  return (
    <>
      <Hero />
      <Features />
      <Pricing />
      <Cta />
      <Footer />
    </>
  );
}
