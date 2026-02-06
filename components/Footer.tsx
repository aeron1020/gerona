"use client";

export default function Footer() {
  return (
    <footer className="bg-white py-12 px-6 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        

        <div className="text-center md:text-left">
          <h2 className="text-xl font-black tracking-tighter text-ocean-900">
            GERONA<span className="text-ocean-500">.</span>
          </h2>
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] mt-1">
            Official Town Showcase
          </p>
        </div>

 
        <div className="text-center py-4 px-8 border-x border-gray-100">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">
           Web Dev I — Activity
          </p>
          <p className="text-sm text-gray-800 mt-1">
            Submitted to <span className="font-bold text-ocean-600">Sir Jade</span>
          </p>
          <p className="text-[11px] text-gray-400 mt-1">
            by <span className="font-medium">Olsen Aeron</span>
          </p>
        </div>


        <div className="text-center md:text-right">
          <p className="text-gray-400 text-[10px] font-medium">
            © {new Date().getFullYear()} Gerona, Tarlac.
          </p>
        </div>

      </div>
    </footer>
  );
}