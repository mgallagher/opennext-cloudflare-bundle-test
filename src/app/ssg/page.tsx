import React from "react";

export const dynamic = "force-static";

export default function SsgPage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>SSG Page</h1>
      <p>This page is prerendered at build time.</p>
    </main>
  );
}
