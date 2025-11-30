import { useLocation } from "react-router";

export default function Breadcrumbs() {
  const location = useLocation();
  let tabArray = location.pathname.split('/');
  //remove blanks
  tabArray = tabArray.map((tab) => tab.length < 1 ? 'home' : tab );
  //remove duplicates
  const uniqueTabs = tabArray.filter((name, index) => tabArray.indexOf(name) === index);
  console.log(tabArray, uniqueTabs)
  return (
    <nav className="flex justify-start items-center space-x-2 my-2 mx-auto">
      {uniqueTabs.map((tab, index) => {
        const tabName = tab.charAt(0).toUpperCase() + tab.slice(1);
        const href = tab === 'home' ? '/' : `/${tab}`;
        if (index === uniqueTabs.length - 1) {
          return <a href={href} className="text-blue-400 text-lg text-bold cursor-pointer hover:text-blue-500 rounded p-1 hover:bg-blue-200 transition-colors">{tabName}</a>
        } else {
          return <><a href={href} className="text-gray-400 text-lg text-semibold cursor-pointer mr-3 hover:text-blue-500 rounded p-1 hover:bg-blue-200 transition-colors">{tabName}</a><span>|</span></>
        }
      })}
    </nav>
  );
}




