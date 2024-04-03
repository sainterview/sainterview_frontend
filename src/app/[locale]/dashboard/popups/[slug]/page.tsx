"use client";
import Link from "next/link";

export default function PhotoPage({
  params: { id: slug },
}: {
  params: { id: string };
}) {
  return (
    <section className="py-24">
      <div className="container"></div>
    </section>
  );
}
