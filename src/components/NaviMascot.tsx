"use client";

import Image from "next/image";
import { useState } from "react";

export function NaviMascot() {
  const [videoReady, setVideoReady] = useState(false);

  return (
    <div className="navi-stage" aria-label="Navi, the AI Career Navigator mascot">
      <div className="navi-orbit navi-orbit-one" />
      <div className="navi-orbit navi-orbit-two" />

      <div className="navi-glow" />
      <video
        className={`navi-video ${videoReady ? "navi-video-ready" : ""}`}
        autoPlay
        loop
        muted
        playsInline
        poster="/images/navi-mascot.png"
        preload="metadata"
        onCanPlay={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
      >
        <source src="/videos/navi-rotating.mp4" type="video/mp4" />
      </video>

      {!videoReady && (
        <Image
          className="navi-fallback"
          src="/images/navi-mascot.png"
          alt="Navi AI mascot"
          width={1024}
          height={1024}
          priority
        />
      )}

      <div className="navi-status">
        <span className="navi-status-dot" />
        Navi is ready
      </div>

      <div className="navi-skill-card navi-skill-card-left">
        <span>Career match</span>
        <strong>92%</strong>
      </div>
      <div className="navi-skill-card navi-skill-card-right">
        <span>Skills mapped</span>
        <strong>24</strong>
      </div>
    </div>
  );
}
