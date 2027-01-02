import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { legal, site } from "@/data/site";

export const metadata: Metadata = {
    title: `Datenschutzerklärung | ${site.name}`,
};

export default function DatenschutzPage() {
    return (
        <main className="py-16 sm:py-24">
            <Container className="max-w-3xl space-y-10">
                <h1 className="wrap-break-word hyphens-auto text-3xl font-semibold tracking-tight text-secondary sm:text-4xl">Datenschutzerklärung</h1>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">1. Verantwortlicher</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        {legal.firm}
                        <br />
                        Inhaber: {legal.owner}
                        <br />
                        {legal.street}
                        <br />
                        {legal.postalCity}
                        <br />
                        Telefon: {site.phone}
                        <br />
                        E-Mail: {site.email}
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">2. Hosting und Server-Logdateien</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Diese Website wird bei Netlify, Inc., USA, gehostet. Beim Aufruf der Seiten verarbeitet Netlify technisch notwendige Daten, insbesondere IP-Adresse, Datum und Uhrzeit, aufgerufene Seite sowie Browsertyp. Das dient der sicheren und stabilen Bereitstellung der Website und beruht auf unserem berechtigten Interesse (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden nur so lange gespeichert, wie es für diese Zwecke erforderlich ist. Netlify verarbeitet die Daten als unser Auftragsverarbeiter.
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Netlify ist unter dem EU-US Data Privacy Framework zertifiziert (Art. 45 DSGVO). Weitere Informationen: <a href="https://www.netlify.com/privacy/" className="underline hover:text-foreground">Datenschutzhinweise von Netlify</a>.
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Schriftarten und Bilder werden über unseren Hoster ausgeliefert. Ihr Browser baut dafür keine Verbindung zu weiteren Anbietern auf.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">3. Kontaktaufnahme</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Wenn Sie uns über das Kontaktformular, per E-Mail oder telefonisch kontaktieren, verarbeiten wir die Angaben, die Sie uns dabei machen (etwa Name, E-Mail-Adresse, Telefonnummer und Inhalt Ihrer Anfrage), um Ihre Anfrage zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag oder dessen Anbahnung gerichtet ist, im Übrigen unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Angaben aus dem Kontaktformular werden per E-Mail an uns übermittelt. Außerdem erhalten Sie an die angegebene Adresse eine automatische Eingangsbestätigung. Für den Versand nutzen wir den Dienst Resend der Plus Five Five, Inc., USA, als Auftragsverarbeiter. Die Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework (Art. 45 DSGVO) und die EU-Standardvertragsklauseln (Art. 46 DSGVO). Weitere Informationen: <a href="https://resend.com/legal/privacy-policy" className="underline hover:text-foreground">Datenschutzhinweise von Resend</a>.
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Für unsere E-Mails nutzen wir Google Workspace der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, als Auftragsverarbeiter. Dabei können Daten auch an die Google LLC in den USA übermittelt werden; dies stützt sich auf das EU-US Data Privacy Framework (Art. 45 DSGVO) und die EU-Standardvertragsklauseln (Art. 46 DSGVO). Weitere Informationen: <a href="https://policies.google.com/privacy" className="underline hover:text-foreground">Datenschutzerklärung von Google</a>.
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Wir löschen Ihre Angaben, sobald Ihre Anfrage abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">4. Ihre Rechte</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer bei uns gespeicherten personenbezogenen Daten sowie ein Recht auf Datenübertragbarkeit. Bei Fragen wenden Sie sich bitte an die oben genannte Kontaktadresse.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">5. Widerspruchsrecht (Art. 21 DSGVO)</h2>
                    <p className="text-sm font-semibold leading-7 text-foreground">
                        Soweit wir Ihre Daten auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO) verarbeiten, können Sie dieser Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen. Für den Widerspruch genügt eine formlose Nachricht an die oben genannte Kontaktadresse.
                    </p>
                </section>

                <section className="space-y-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">6. Beschwerderecht bei der Aufsichtsbehörde</h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist:<br />
                        Der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit<br />
                        Ludwig-Erhard-Straße 22<br />
                        20459 Hamburg
                    </p>
                </section>
            </Container>
        </main>
    );
}
