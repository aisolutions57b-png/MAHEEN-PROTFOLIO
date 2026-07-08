export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h3 className="text-white font-bold text-xl mb-2">Maheen Ansari</h3>
        <p className="text-gray-500 text-sm mb-2">
          Transforming business bottlenecks into intelligent AI systems.
        </p>
        <p className="text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
