import Navbar from "@/components/NavBar";
import History from "@/components/History";
import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col items-center justify-center text-center px-4"
      >
        <img
          src="https://geronatarlac.gov.ph/wp-content/uploads/2021/04/gerona-36156667.png"
          className="w-32 h-32 mb-6 animate-pulse opacity-90"
          alt="Official Seal"
        />
        <h1 className="text-7xl md:text-9xl font-black text-emerald-950 mb-6 tracking-tighter">
          Gerona.
        </h1>
      </section>

      {/* History Section from Component */}
      <History />

      {/* Other sections can go here... */}

      <Gallery />
    </main>
  );
}
