"use client";

import { useEffect, useRef } from "react";

const OFFERWALL_BASE_URL = "https://edgecash.ai/offer-wall/61/50";

function getUserId(): string {
  let userID = localStorage.getItem("user_id");

  if (!userID) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      userID = window.crypto.randomUUID();
    } else {
      userID =
        "user_" +
        Date.now().toString(36) +
        "_" +
        Math.random().toString(36).substring(2, 15);
    }

    localStorage.setItem("user_id", userID);
  }

  return userID;
}

export function OfferWallClient() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    const loader = loaderRef.current;
    if (!iframe || !loader) return;

    const handleLoad = () => {
      loader.classList.add("hidden");
    };

    try {
      const userID = getUserId();
      const iframeURL = `${OFFERWALL_BASE_URL}?sub1=${encodeURIComponent(userID)}&_t=${Date.now()}`;

      iframe.addEventListener("load", handleLoad, { once: true });
      iframe.src = iframeURL;
    } catch (error) {
      console.error("Offer Wall Error:", error);
      loader.classList.add("hidden");
    }

    return () => {
      iframe.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100dvh-5rem)] w-full bg-canvas">
      <div
        id="loader"
        ref={loaderRef}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-surface/90"
      >
        <div className="size-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
        <p className="text-sm font-medium text-body">Loading offer wall...</p>
      </div>

      <iframe
        id="offerFrame"
        ref={iframeRef}
        title="cheaperbox.com Offer Wall"
        className="block h-[calc(100dvh-5rem)] w-full border-0"
        allow="clipboard-write"
      />
    </section>
  );
}
