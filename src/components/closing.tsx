import Image from "next/image";

import { site } from "@/lib/site";

import { PlayLink } from "./play-link";

/** The navy band that ends every household page: get the app. */
export function Closing({ title }: { title: string }) {
  return (
    <section className="closing">
      <div className="wrap section-top">
        <div>
          <h2>{title}</h2>
          <PlayLink />
        </div>
        <a href={site.play} className="hidden md:block">
          <Image
            unoptimized
            src="/website/google-play.png"
            width={138}
            height={138}
            alt="Scan to get GRID on Google Play"
          />
        </a>
      </div>
    </section>
  );
}
