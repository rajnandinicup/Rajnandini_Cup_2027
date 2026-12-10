import type { Metadata } from "next";
import { site } from "@/content/site";
import { mapEmbedUrl, mapLink, whatsappLink } from "@/lib/links";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { PageHero, SocialLinks } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.organiser.name} for team entry, sponsorship and media enquiries about the ${site.name}.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const c = site.contact;
  const wa = whatsappLink(`Hello, I have a question about the ${site.name}.`);
  const waDigits = c.whatsapp.replace(/\D/g, "");
  const waLabel = /^91\d{10}$/.test(waDigits) ? `+91 ${waDigits.slice(2, 7)} ${waDigits.slice(7)}` : `+${waDigits}`;
  const items = [
    wa && { ic: "chat" as const, k: "WhatsApp", v: waLabel, href: wa },
    c.phone && { ic: "phone" as const, k: "Call", v: c.phone, href: `tel:${c.phone.replace(/\s/g, "")}` },
    c.email && { ic: "mail" as const, k: "Email", v: c.email, href: `mailto:${c.email}` },
    { ic: "pin" as const, k: "Ground", v: site.venue.address, href: mapLink() },
    c.officeAddress && { ic: "shield" as const, k: "Club", v: c.officeAddress, href: "" },
  ].filter(Boolean) as { ic: "chat"; k: string; v: string; href: string }[];

  return (
    <>
      <PageHero crumb="Contact" eyebrow="Contact" title={<>Talk to the <span className="grad-text">committee</span></>} lead="Team entry, sponsorship, media or a question about match days. Send a message and the organising committee will reply." />
      <section className="section tight">
        <div className="wrap contact-grid">
          <div className="reveal">
            <ContactForm />
          </div>
          <div className="stack reveal" style={{ gap: 12 }}>
            <div className="c-list">
              {items.map((i) => {
                const inner = (
                  <>
                    <span className="ic">
                      <Icon name={i.ic} />
                    </span>
                    <span>
                      <span className="k" style={{ display: "block" }}>
                        {i.k}
                      </span>
                      <span className="v">{i.v}</span>
                    </span>
                  </>
                );
                return i.href ? (
                  <a className="c-item" key={i.k} href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className="c-item" key={i.k}>
                    {inner}
                  </div>
                );
              })}
            </div>
            <SocialLinks />
          </div>
        </div>
      </section>
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap reveal">
          <iframe className="map" src={mapEmbedUrl()} title={`Map: ${site.venue.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
