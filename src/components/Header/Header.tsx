import logo from "../../assets/img/logo.svg";
import NavMobile from "./NavMobile";

export type TNavbarLink = {
  title: string,
  href: string
}
export default function Header () {
  const navbarLinks: TNavbarLink[] = [
    { title: 'Home', href: '/' },
    { title: 'Contracts', href: '/contracts' },
    { title: 'About', href: '#' },
    { title: 'Settings', href: '#' },
    
  ]
  return (
  <header className="bg-gray-100 shadow-sm">
  <div className="mx-4 px-4 sm:px-4 lg:px-6 py-0">
    <div className="flex justify-between h-(--header-height) items-center leading-[-110%] tracking-[-0.36px]">
      
      {/* <!-- Logo --> */}
      <div className="flex justify-between items-center">
        <a href="/" className="flex justify-between items-center font-semibold text-blue-600 pr-3 border-r-2 border-r-gray-500">
            <img src={logo} alt="axpo-s logo" className="align-middle" />
        </a>
      </div>
      

      {/* <!-- Desktop Navigation --> */}
      <nav className="hidden md:flex space-x-4">
        {navbarLinks.map((link) => <a href={link.href} className="text-gray-700 hover:text-blue-600">{link.title}</a> )}
      </nav>
      {/* Mobile Navigation */}
      <NavMobile links={navbarLinks}></NavMobile>
      
    </div>
  </div>
</header>

  );
};

