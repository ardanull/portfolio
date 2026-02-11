import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Container from "@/components/ui/container";
import Gallery from "@/components/work/gallery";
import { works, getWorkBySlug } from "@/data/works";

type WorkPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = params;
  const work = getWorkBySlug(slug);
  if (!work) {
    return {};
  }

  return {
    title: work.title,
    description: work.description,
    openGraph: {
      title: work.title,
      description: work.description,
    },
  };
}

export default function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const currentIndex = works.findIndex((item) => item.slug === slug);
  const nextWork = works[(currentIndex + 1) % works.length];

  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="py-20">
        <Container className="space-y-16">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Case Study</p>
            <h1 className="font-display text-4xl text-foreground md:text-5xl">{work.title}</h1>
            <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.24em] text-foreground/60">
              <span>{work.role}</span>
              <span>{work.year}</span>
              <span>{work.client}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {work.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-[0.2em] text-foreground/60"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="rounded-[24px] border border-border/60 bg-surface/70 p-6">
                <h2 className="text-lg text-foreground">Problem</h2>
                <p className="mt-3 text-sm text-muted">{work.problem}</p>
              </div>
              <div className="rounded-[24px] border border-border/60 bg-surface/70 p-6">
                <h2 className="text-lg text-foreground">Solution</h2>
                <p className="mt-3 text-sm text-muted">{work.solution}</p>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-lg text-foreground">Key Metrics</h2>
              <div className="grid gap-4">
                {work.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[20px] border border-border/60 bg-surface/70 p-4"
                  >
                    <p className="text-2xl text-foreground">{metric.value}</p>
                    <p className="text-xs uppercase tracking-[0.24em] text-foreground/50">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-lg text-foreground">Gallery</h2>
            <Gallery images={work.gallery} title={work.title} />
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-lg text-foreground">Tech Details</h2>
              <ul className="space-y-3 text-sm text-muted">
                {work.techDetails.map((detail) => (
                  <li key={detail} className="rounded-[18px] border border-border/60 p-4">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="text-lg text-foreground">Highlights</h2>
              <ul className="space-y-3 text-sm text-muted">
                {work.highlights.map((detail) => (
                  <li key={detail} className="rounded-[18px] border border-border/60 p-4">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border/40 pt-8 text-xs uppercase tracking-[0.24em] text-foreground/60">
            <span>Next Project</span>
            <Link href={`/work/${nextWork.slug}`} className="link-underline text-foreground/80">
              {nextWork.title}
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
