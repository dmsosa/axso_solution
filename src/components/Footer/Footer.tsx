export default function Footer() {
  return (
      <footer className="bg-white border-t mt-8 max-h-(--footer-height)">
        <div className="max-w-7xl mx-auto px-6 py-4 text-gray-600 text-sm">
          © {new Date().getFullYear()} Axpo Dashboard — All rights reserved.
        </div>
      </footer>
  );
}

