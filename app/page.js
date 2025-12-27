import AboutUs from "@/components/AboutUs";
import Banner from "@/components/Banner";
import FeaturesStrip from "@/components/FeaturesStrip";
import Hero from "@/components/HeroSection";
import ReviewsBlock from "@/components/ReviewsBlock";
import ContactComponent from "@/components/ContactComponent";
export default function Home() {
  return (
    <>
      <Hero />
      <Banner />
      <AboutUs />
      <FeaturesStrip />
      <ReviewsBlock />
      <ContactComponent />
    </>
  );
}
