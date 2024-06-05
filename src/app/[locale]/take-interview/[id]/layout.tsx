import ScreenModal from "@/components/custom/screenModal";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <div>
        <ScreenModal />
        {children}
      </div>
    </main>
  );
}
