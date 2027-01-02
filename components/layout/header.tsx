"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";

import { Button, buttonVariants } from "../ui/button";
import { Container } from "../ui/container";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { LogoMark } from "./logo-mark";

export function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="flex shrink-0 items-center">
                    <LogoMark />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 lg:flex">
                    {navigation.items.map((item) => (
                        <Link key={item.label} href={item.href} className="relative py-1 text-sm font-medium text-foreground transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-accent hover:after:scale-x-100 focus-visible:after:scale-x-100">
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu & CTA */}
                <div className="flex shrink-0 items-center lg:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label={navigation.menuLabel}>
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-70 px-6" aria-describedby={undefined}>
                            <SheetHeader>
                                <SheetTitle asChild>
                                    <Link href="/" className="flex h-full items-center py-2" onClick={() => setOpen(false)}>
                                        <LogoMark />
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>
                            <nav className="flex flex-col gap-4 py-4">
                                {navigation.items.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="text-sm font-medium text-foreground transition hover:text-accent"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                            <Link
                                href="/#kontakt"
                                className={cn(buttonVariants({ variant: "default" }), "w-full rounded-full")}
                                onClick={() => {
                                    setOpen(false);
                                    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                {navigation.cta}
                            </Link>
                        </SheetContent>
                    </Sheet>
                </div>
            </Container>
        </header>
    );
}
