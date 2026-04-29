"use client";

export const Header = () => {
    return (
        <header className="sticky top-0 z-50 py-2 backdrop-blur-md shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <label className="text-sm font-bold tracking-wide">SRG</label>
                <a
                    href="https://github.com/Mikey-san8/SimpleReceiptGenerator-Next.js"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        className="w-4 h-4">
                        <path
                            fillRule="evenodd"
                            d="M12 .297a12 12 0 00-3.794 23.392c.6.113.82-.26.82-.577v-2.172c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.807 1.304 3.492.997.108-.776.42-1.304.762-1.605-2.665-.303-5.466-1.334-5.466-5.933 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 016.003 0c2.292-1.552 3.298-1.23 3.298-1.23.654 1.652.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.805 5.628-5.476 5.924.43.372.823 1.102.823 2.222v3.293c0 .32.218.694.826.576A12.004 12.004 0 0012 .297z"
                            clipRule="evenodd" />
                    </svg>
                </a>
            </div>
        </header>
    );
};