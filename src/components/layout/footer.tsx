import Link from "next/link";
import { socials } from "@/data/site";
import Container from "@/components/ui/container";

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 text-sm uppercase tracking-[0.3em] text-foreground/60">
          <p>Arda Yaşdiken</p>
          <p className="text-xs text-foreground/40">Creative- Full Stack Developer</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.2em] text-foreground/60">
          {socials.map((item) => (
            <Link key={item.label} href={item.href} className="link-underline">
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
