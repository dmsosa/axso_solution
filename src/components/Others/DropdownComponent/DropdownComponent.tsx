import classNames from "classnames";
import { useState, type ReactNode } from "react";
import chevron from '../../../assets/img/chevron_up.svg';
interface IContractListProps {
    title: string;
    children: ReactNode | ReactNode[];
}

export default function DropdownComponent({ title, children }: IContractListProps) {
    const [active, setActive ] = useState<boolean>(false);
    const clazz = classNames("block relative overflow-hidden transition-[height] transition-[max-height] duration-[0.5s] ease-in-out",
        active ? "max-h-[10000px]" : "max-h-0"
    )
    return (
        <div className={`relative mb-3 min-w-full border-b-4 border-b-gray-300 p-3 pb-4 rounded-sm 
        hover:bg-gray-300 transition-colors cursor-pointer ${active ? 'active': ''}`}  onClick={() => setActive(!active)}>
            <div className="flex justify-between items-center">
                <a className={"block text-medium text-gray-600 no-underline mb-4"}>{title}</a>
                <img src={chevron} alt={`Dropdown arrow ${active ? 'up':'down'}`} className={`inline max-w-8 ${active ? 'rotate-0':'rotate-180 transition-transform duration-[0.1s]'
                }`} />
            </div>
            
            <div className={clazz}>
                { children }
            </div>
        </div>
    );
}