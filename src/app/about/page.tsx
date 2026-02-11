import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process";

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <About />
        <Services />
        <Process />
      </main>
      <Footer />
    </div>
  );
}
