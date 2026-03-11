import React from "react";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [{ slug: "alpha" }, { slug: "beta" }];
}

export const dynamicParams = false;

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Product: {slug}</h1>
      <p>This dynamic route is prerendered via generateStaticParams.</p>
    </main>
  );
}
