import classNames from "classnames";
import { useState, type ReactNode } from "react";

interface IContractListProps {
    title: string;
    children: ReactNode | ReactNode[];
}

export default function DropdownComponent({ title, children }: IContractListProps) {
    const [active, setActive ] = useState<boolean>(false);
    const clazz = classNames("block relative overflow-hidden transition-[height] transition-[max-height] duration-[1s] ease-in-out",
        active ? "max-h-[10000px]" : "max-h-0"
    )
    return (
        <div className="relative mb-3 min-w-full border-b-4 border-b-blue-300 p-3"  onClick={() => setActive(!active)}>
            <div className="flex justify-between items-center">
                <a className={`block text-medium text-gray-600 no-underline cursor-pointer
    hover:bg-red-500 transition-colors ${active ? 'active': ''}`}>{title}</a>
                <span className="">Icon</span>
            </div>
            
            <div className={clazz}>
                { children }
            </div>
        </div>
    );
}