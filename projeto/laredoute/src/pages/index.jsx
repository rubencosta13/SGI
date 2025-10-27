import React from "react";
import { ContentHero } from "../components/content-hero";

// eslint-disable-next-line react/display-name
export default () => {
  return (
    <div className="flex flex-col h-screen">
      <ContentHero
        title="Sofa Signatures"
        videoSrc="https://customer-aa5qh5a5cu06go6j.cloudflarestream.com/d0f815ceb8aa2e9b5b8ccbce1c2fbc4a/iframe?letterboxColor=white&autoplay=true&mute=true"
        aspectRatio="15/8"
        linkHref="/pplp/100/75363/158092/cat-75396.aspx#opeco=hphome:zsa::ah25_sofa"
        buttons={[
          {
            text: "Descobrir",
            href: "/pplp/100/75363/158092/cat-75396.aspx#opeco=hphome:zsa::ah25_sofa",
          },
        ]}
      />
    </div>
  );
};
