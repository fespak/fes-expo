import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ExpoSchedule from "@/components/ExpoSchedule";
import WhyAttend from "@/components/WhyAttend";
import BonusTips from "@/components/BonusTips";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ExpoSchedule />
        <WhyAttend />
        <BonusTips />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
