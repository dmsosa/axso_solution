import { useState } from "react";
import type { TNavbarLink } from "./Header";

export default function NavMobile ({ links } : { links: TNavbarLink[] }) {
    const [active, setActive ] = useState<boolean>(false);
  return (
    <div className="relative md:hidden block">
    {/* <!-- Mobile Button --> */}
        <button 
            id="nav-mobile-btn"
            className="text-gray-700 focus:outline-2 focus:outline-blue-300 hover:cursor-pointer hover:bg-gray-300 transition-colors p-1 rounded"
            onClick={() => setActive(!active)}
        >
            {/* <!-- Hamburger Icon --> */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        </button>
        {/* <!-- Mobile Menu --> */}
        <nav 
            id="nav-mobile"
            className={`absolute top-full right-1 flex-col space-y-2 px-4 pb-4 bg-white shadow-sm leading-[-110%] tracking-[-0.36px] ${active ? 'flex':'hidden'}`}
        >
            {links.map((link) => <a href={link.href} className="text-gray-700 hover:text-blue-600 not-first:border-t-1 not-first:border-t-gray-400 pt-2 z-9999">{link.title}</a> )}
        </nav>
    </div>

  );
};

