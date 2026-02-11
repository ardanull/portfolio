import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import RevealImage from "@/components/ui/reveal-image";
import TiltCard from "@/components/ui/tilt-card";

const preview =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900'>
      <rect width='100%' height='100%' fill='#0c0c14'/>
      <rect x='120' y='120' width='1160' height='660' rx='36' fill='rgba(255,255,255,0.04)' stroke='rgba(255,255,255,0.12)'/>
      <text x='180' y='260' fill='white' font-family='Arial' font-size='48'>Styleguide Preview</text>
    </svg>`,
  );

export default function StyleguidePage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="py-20">
        <Container className="space-y-16">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Styleguide</p>
            <h1 className="font-display text-4xl text-foreground md:text-5xl">
              Premium system tokens and components.
            </h1>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-lg text-foreground">Buttons</h2>
              <div className="flex flex-wrap gap-4">
                <Button>Primary</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-lg text-foreground">Typography</h2>
              <div className="space-y-3 text-foreground/70">
                <p className="font-display text-3xl">Futuristic editorial headline.</p>
                <p className="text-sm">
                  Body copy is clean, calm, and tuned for readability with a premium edge.
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Eyebrow / Overline
                </p>
              </div>
            </div>
          </div>
          <TiltCard className="rounded-[28px] border border-border/60 bg-surface/70 p-6">
            <RevealImage
              src={preview}
              alt="Styleguide preview"
              width={1400}
              height={900}
              className="h-[320px] w-full rounded-[22px] object-cover"
            />
          </TiltCard>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
