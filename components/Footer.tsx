"use client";

import { MdCopyright } from "react-icons/md";

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-4 text-sm border-t border-black/5">
            <div className="container mx-auto flex items-center justify-center gap-1">
                <MdCopyright className="h-5 w-5" /> SRG {currentYear} All rights reserved
            </div>
        </footer>
    );
};