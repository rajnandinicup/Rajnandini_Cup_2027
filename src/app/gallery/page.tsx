import type { Metadata } from "next";
import { site } from "@/content/site";
import { listImages } from "@/lib/assets";
import { liveUrl } from "@/lib/links";
import GalleryGrid from "@/components/GalleryGrid";
import Icon from "@/components/Icon";
import { PageHero, PlaceholderTile } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos from the ${site.name}: match nights, guests of honour and prize ceremonies at ${site.venue.name}, ${site.organiser.city}.`,
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  const images = listImages("gallery");
  const watch = liveUrl();
  return (
    <>
      <PageHero crumb="Gallery" eyebrow="Gallery" title={<>Nights under <span className="grad-text">the lights</span></>} lead="Match action, packed galleries, legends in Burdwan and the trophy moments." />
      <section className="section tight">
        <div className="wrap">
          {images.length > 0 ? (
            <GalleryGrid items={images} />
          ) : (
            <div className="grid-3">
              {["Finals night", "Opening ceremony", "Match action", "Guests of honour", "Prize ceremony", "The crowd"].map((k) => (
                <div key={k} style={{ height: 260 }}>
                  <PlaceholderTile kicker="Photos coming soon" title={k} />
                </div>
              ))}
            </div>
          )}
          {watch && (
            <div className="center" style={{ marginTop: 44, display: "flex", justifyContent: "center" }}>
              <a className="btn btn-primary" href={watch} target="_blank" rel="noopener noreferrer">
                <Icon name="youtube" size={20} /> Watch match videos on YouTube
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
