import Image from "next/image";
import Link from "next/link";

import { footerLinks, site } from "@/data/site";

import { Container } from "../ui/container";

export function Footer() {
    return (
        <footer className="border-t border-border bg-muted">
            <Container className="py-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <Image src="/logo/logo-rund.svg" alt={site.logoAlt} width={240} height={240} />
                    <div className="flex items-center gap-5 text-sm text-muted-foreground">
                        {footerLinks.map((link) => (
                            <Link key={link.label} href={link.href} className="hover:text-accent">{link.label}</Link>
                        ))}
                    </div>
                </div>
            </Container>
        </footer>
    );
}
