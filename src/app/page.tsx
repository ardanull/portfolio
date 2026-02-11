import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import SelectedWork from "@/components/sections/selected-work";
import Services from "@/components/sections/services";
import CodeLab from "@/components/sections/code-lab";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import About from "@/components/sections/about";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <Services />
        <CodeLab />
        <Process />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
