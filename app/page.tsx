import Hero from "@/components/Hero";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import PriceCards from "@/components/PriceCards";
import WhyThermal from "@/components/WhyThermal";
import WhyUs from "@/components/WhyUs";
import FeaturedProducts from "@/components/FeaturedProducts";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <div className="xmas-block xmas-banner">
        Merry Christmas &amp; Happy New Year from the <span>Pharmabest Supplies</span> team
      </div>
      <BenefitsMarquee />
      <PriceCards />
      <WhyThermal />
      <WhyUs />
      <FeaturedProducts />
      <Contact />
    </>
  );
}
