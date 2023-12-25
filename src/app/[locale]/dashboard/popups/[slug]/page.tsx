import Link from "next/link";

import PhotoCard from "@/components/custom/modal/PhotoCard";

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
