import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ExpoSchedule from "@/components/ExpoSchedule";
import WhyAttend from "@/components/WhyAttend";
import IeltsMasterclass from "@/components/IeltsMasterclass";
import BonusTips from "@/components/BonusTips";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";
import { EventSchema } from "@/components/JsonLd";
import { expoSchedule } from "@/data/expoData";

export default function Home() {
  return (
    <>
      <EventSchema events={expoSchedule} />
      <Header />
      <main>
        <Hero />
        <About />
        <ExpoSchedule />
        <WhyAttend />
        <IeltsMasterclass />
        <BonusTips />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}

