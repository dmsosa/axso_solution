import logo from "../../assets/img/logo.svg";

export default function Header () {
  return (
  <header className="bg-gray-300 shadow-sm">
  <div className="max-w-7xl mx-4 px-4 sm:px-4 lg:px-6 py-0">
    <div className="flex justify-between h-16 items-center">
      
      {/* <!-- Logo --> */}
      <div className="flex justify-between items-center">
        
        <a href="/" className="flex justify-between items-center font-semibold text-blue-600 pr-3 border-r-gray-700 border-r-2">
            <img src={logo} alt="axpo-s logo" className="align-middle" />
        </a>
      </div>
      

      {/* <!-- Desktop Navigation --> */}
      <nav className="hidden md:flex space-x-8">
        <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
        <a href="#" className="text-gray-700 hover:text-blue-600">Services</a>
        <a href="#" className="text-gray-700 hover:text-blue-600">About</a>
        <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>
      </nav>

      {/* <!-- Mobile Button --> */}
      <button 
        id="menu-btn"
        className="md:hidden text-gray-700 focus:outline-none"
      >
        {/* <!-- Hamburger Icon --> */}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>

  {/* <!-- Mobile Menu --> */}
  <nav 
    id="mobile-menu"
    className="md:hidden hidden flex-col space-y-2 px-4 pb-4 bg-white shadow-sm"
  >
    <a href="#" className="block text-gray-700 hover:text-blue-600">Home</a>
    <a href="#" className="block text-gray-700 hover:text-blue-600">Services</a>
    <a href="#" className="block text-gray-700 hover:text-blue-600">About</a>
    <a href="#" className="block text-gray-700 hover:text-blue-600">Contact</a>
  </nav>
</header>

  );
};

