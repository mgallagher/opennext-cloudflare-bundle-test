import React from "react";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default function NodeRuntimePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Node.js Runtime Page</h1>
      <p>This route runs on the Node.js runtime.</p>
      <p>Current server date: {new Date().toISOString()}</p>
    </main>
  );
}
