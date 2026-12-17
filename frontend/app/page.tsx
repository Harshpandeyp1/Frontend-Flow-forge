import Navbar from "@/component/Landing/Navbar";
import Hero from "@/component/Landing/Hero";
import LandingSections from "@/component/Landing/LandingSections";
import Footer from "@/component/Landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080914]">

      <Navbar />

      <Hero />

      <LandingSections />

      <Footer />

    </main>
  );
}