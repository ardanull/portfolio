import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Contact from "@/components/sections/contact";
import Testimonials from "@/components/sections/testimonials";

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Contact />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
