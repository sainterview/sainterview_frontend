import Modal from "@/components/custom/modal";
import PhotoCard from "@/components/custom/modal/PhotoCard";
import photos, { Photo } from "@/utils/test";

export default function PhotoModal({
  params: { id },
}: {
  params: { id: string };
}) {
  const photo: Photo = photos.find((p) => p.id === id)!;

  return (
    <Modal>
      <PhotoCard photo={photo} />
    </Modal>
  );
}
