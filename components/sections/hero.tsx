import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { benefits, hero } from "@/data/site";
import { cn } from "@/lib/utils";

import { Badge } from "../ui/badge";
import { buttonVariants } from "../ui/button";
import { Container } from "../ui/container";

export function Hero() {
    return (
        <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden border-b border-border">
            <picture>
                <source media="(min-width: 1024px)" srcSet="/images/hero-skyline-anker.svg" />
                <img
                    src="/images/hero-skyline.svg"
                    alt=""
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover object-right-bottom"
                />
            </picture>
            <Container className="relative z-10 py-10 sm:py-20 short:py-6">
                <div className="space-y-6 sm:space-y-8 short:space-y-5">
                    <Badge className="bg-primary px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-primary-foreground">
                        {hero.badge}
                    </Badge>
                    <div className="space-y-5 short:space-y-4">
                        <h1 className="max-w-3xl font-semibold tracking-tight text-secondary text-4xl md:text-5xl lg:text-7xl short:text-5xl">
                            {hero.title} <span className="mt-3 block text-[0.6em] font-medium text-secondary/70">{hero.titleHighlight}</span>
                        </h1>
                        <p className="max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
                            {hero.text}
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Link href="#kontakt" className={cn(buttonVariants({ size: "lg" }), "px-6 text-base shadow-md")}>
                            {hero.primaryCta} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                        <Link
                            href="#leistungen"
                            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-secondary/30 bg-card px-6 text-base shadow-md hover:border-accent hover:bg-accent hover:text-accent-foreground")}
                        >
                            {hero.secondaryCta}
                        </Link>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((item) => (
                            <div key={item} className="flex items-center gap-3 border-l-2 border-l-primary border border-border bg-background/80 px-4 py-3 shadow-sm backdrop-blur">
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                                <span className="text-sm font-medium text-muted-foreground">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
