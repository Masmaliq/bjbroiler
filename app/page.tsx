import {
  DeliveryStrip,
  Ordering,
  OptionalSections,
} from "../components/BusinessInfo";
import PageMotion from "../components/PageMotion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Products from "../components/Products";
import SupplyChain from "../components/SupplyChain";
import Partnership from "../components/Partnership";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DeliveryStrip />
        <About />
        <Products />
        <SupplyChain />
        <Ordering />
        <OptionalSections />
        <Partnership />
      </main>
      <PageMotion />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
