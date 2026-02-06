import Navbar from "@/components/NavBar";
import Hero from "@/components/Hero";
import History from "@/components/History";
import Gallery from "@/components/Gallery";
import FoodHub from "@/components/FoodHub";
import Industries from "@/components/Industries";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-ocean-900">
      <Navbar />

      <Hero />

      <Gallery />

      <FoodHub />

      <Industries />

      <History />

      <Footer />
    </main>
  );
}
