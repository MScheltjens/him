import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { legal, site } from "@/data/site";

export const metadata: Metadata = {
    title: `Impressum | ${site.name}`,
};

export default function ImpressumPage() {
    return (
        <main className="py-16 sm:py-24">
            <Container className="max-w-3xl space-y-10">
                <h1 className="text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">Impressum</h1>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">Angaben gemäß § 5 DDG</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        {legal.owner}
                        <br />
                        {legal.street}
                        <br />
                        {legal.postalCity}
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">Kontakt</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Telefon: {site.phone}
                        <br />
                        E-Mail: {site.email}
                    </p>
                </section>

                {legal.vatId && (
                    <section className="space-y-2">
                        <h2 className="text-lg font-semibold tracking-tight text-foreground">Umsatzsteuer-ID</h2>
                        <p className="text-sm leading-7 text-muted-foreground">
                            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legal.vatId}
                        </p>
                    </section>
                )}

                {legal.commercialRegister && (
                    <section className="space-y-2">
                        <h2 className="text-lg font-semibold tracking-tight text-foreground">Handelsregister</h2>
                        <p className="text-sm leading-7 text-muted-foreground">{legal.commercialRegister}</p>
                    </section>
                )}

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        {legal.owner}
                        <br />
                        {legal.street}, {legal.postalCity}
                    </p>
                </section>

                <p className="text-xs text-muted-foreground/70">
                    Diese Seite ist ein Platzhalter und ersetzt keine rechtliche Prüfung. Bitte die markierten Angaben vor Veröffentlichung vervollständigen.
                </p>
            </Container>
        </main>
    );
}
