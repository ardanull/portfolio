import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Container from "@/components/ui/container";
import RevealImage from "@/components/ui/reveal-image";
import TiltCard from "@/components/ui/tilt-card";
import { works } from "@/data/works";

export default function WorkPage() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="py-20">
        <Container className="space-y-12">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Work</p>
            <h1 className="font-display text-4xl text-foreground md:text-5xl">
              Premium case studies with measurable outcomes.
            </h1>
            <p className="max-w-2xl text-sm text-muted">
              Editorial-driven portfolio spanning product launches, studio brands, and immersive
              storytelling with a focus on performance and clarity.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {works.map((work) => (
              <TiltCard
                key={work.slug}
                className="rounded-[28px] border border-border/60 bg-surface/70 p-6 shadow-[0_24px_60px_rgba(6,6,12,0.5)]"
              >
                <Link href={`/work/${work.slug}`} className="space-y-6">
                  <RevealImage
                    src={work.cover}
                    alt={`${work.title} preview`}
                    width={1200}
                    height={760}
                    className="h-64 w-full rounded-[22px] object-cover"
                  />
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-muted">
                    <span>{work.client}</span>
                    <span>{work.year}</span>
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-xl text-foreground">{work.title}</h2>
                    <p className="text-sm text-muted">{work.description}</p>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
