import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Transformations from "@/components/Transformations";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <Transformations />
      <About />
      <Certificates />
      <Contact />

      <footer className="py-8 text-center border-t border-white/5 bg-black/20 text-sm text-muted-foreground flex flex-col gap-2">
        <p>© {new Date().getFullYear()} Aashil Fitness. All rights reserved.</p>
        <p className="text-xs">Designed for Excellence.</p>
      </footer>
    </main>
  );
}
