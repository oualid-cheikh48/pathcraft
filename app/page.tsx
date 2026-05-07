"use client";

import dynamic from "next/dynamic";
import Background from "./components/Background";
import Cursor from "./components/Cursor";
import OrbitalSystem from "./components/OrbitalSystem";

// Disable SSR for canvas-based components
const BgNoSSR = dynamic(() => import("./components/Background"), { ssr: false });

export default function Home() {
  return (
    <main className="noise">
      <Cursor />
      <BgNoSSR />
      <OrbitalSystem />
    </main>
  );
}