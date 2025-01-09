import "../globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative h-screen bg-gray-100">
      {/* Modal Overlay */}
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
        {/* Modal */}
        <div className="bg-white px-8 py-6 rounded-2xl shadow-lg text-center max-w-sm w-full">
          <h2 className="text-xl font-semibold mb-4 text-black">
            System Under Maintenance
          </h2>
          <p className="text-gray-700 mb-6">
            If you have any urgent queries, email us at{" "}
            <a
              href="mailto:support@sainterview.in"
              className="text-blue-500 underline"
            >
              support@sainterview.in
            </a>
          </p>
          <button
            onClick={() => console.log("Close modal functionality here")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div>{children}</div>
    </main>
  );
}
