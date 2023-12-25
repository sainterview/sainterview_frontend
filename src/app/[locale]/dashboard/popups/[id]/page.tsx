import Link from "next/link";
import photos, { Photo } from "@/utils/test";
import PhotoCard from "@/components/custom/modal/PhotoCard";

export default function PhotoPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const photo: Photo = photos.find((p) => p.id === id)!;

  return (
    <section className="py-24">
      <div className="container"></div>
    </section>
  );
}
