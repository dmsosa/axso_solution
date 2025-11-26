import { useEffect, useState } from "react";

//Format Date to String
export function useRelativeTime(date: Date) {
    const getRelativeTime = () => {
    const now = new Date();
    const then = new Date(date);
    const diff = (now.getTime() - then.getTime()) / 1000; // seconds
    console.log(diff, then, now )
    if (diff < 60) return "vor wenigen Sekunden";
    if (diff < 3600) return `vor ${Math.floor(diff / 60)} Minuten`;
    if (diff < 86400) return `vor ${Math.floor(diff / 3600)} Stunden`;
    if (diff < 172800) return "gestern";
    if (diff < 604800) return `vor ${Math.floor(diff / 86400)} Tagen`;
    if (diff < 2592000) return `vor ${Math.floor(diff / 604800)} Wochen`;
    if (diff < 31536000) return `vor ${Math.floor(diff / 2592000)} Monaten`;

    return `vor ${Math.floor(diff / 31536000)} Jahren`;
  };

    const [ relative, setRelative ] = useState(getRelativeTime());
    useEffect(() => {
        const interval = setInterval(() => {
            setRelative(getRelativeTime());
        }, 60000)
        return clearInterval(interval);
    }, [date]);
    return relative;
}

//Format Date to String
export function useContracts(date: Date) {
    const getRelativeTime = () => {
    const now = new Date();
    const then = new Date(date);
    const diff = (now.getTime() - then.getTime()) / 1000; // seconds
    console.log(diff, then, now )
    if (diff < 60) return "vor wenigen Sekunden";
    if (diff < 3600) return `vor ${Math.floor(diff / 60)} Minuten`;
    if (diff < 86400) return `vor ${Math.floor(diff / 3600)} Stunden`;
    if (diff < 172800) return "gestern";
    if (diff < 604800) return `vor ${Math.floor(diff / 86400)} Tagen`;
    if (diff < 2592000) return `vor ${Math.floor(diff / 604800)} Wochen`;
    if (diff < 31536000) return `vor ${Math.floor(diff / 2592000)} Monaten`;

    return `vor ${Math.floor(diff / 31536000)} Jahren`;
  };

    const [ relative, setRelative ] = useState(getRelativeTime());
    useEffect(() => {
        const interval = setInterval(() => {
            setRelative(getRelativeTime());
        }, 60000)
        return clearInterval(interval);
    }, [date]);
    return relative;
}