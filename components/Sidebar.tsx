"use client";

import { MdRefresh, MdAdd } from "react-icons/md";

interface SidebarProps {
    storeName: string;
    setStoreName: (value: string) => void;
    storeLocation: string;
    setStoreLocation: (value: string) => void;
    newItemName: string;
    setNewItemName: (value: string) => void;
    newItemPrice: string;
    setNewItemPrice: (value: string) => void;
    onAdd: () => void;
    onClear: () => void;
}

export const Sidebar = ({
    storeName,
    setStoreName,
    storeLocation,
    setStoreLocation,
    newItemName,
    setNewItemName,
    newItemPrice,
    setNewItemPrice,
    onAdd,
    onClear,
}: SidebarProps) => {
    return (
        <aside className="flex flex-col gap-2 justify-center h-fit p-12 rounded-lg shadow-lg bg-white/90">
            <label className="text-xl font-bold whitespace-nowrap mb-2">SIMPLE RECEIPT GENERATOR</label>
            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Store/Enterpise Name</label>
                <input
                    type="text"
                    placeholder="e.g. Example Store"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Location</label>
                <input
                    type="text"
                    placeholder="e.g. 0 Location St., Location "
                    value={storeLocation}
                    onChange={(e) => setStoreLocation(e.target.value)}
                    className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Item Name</label>
                <input
                    type="text"
                    placeholder="e.g. Apple"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
            </div>

            <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold">Item Price</label>
                <input
                    type="number"
                    placeholder="0"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    min={0}
                    className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <button onClick={onClear} className="p-2 rounded-full border border-black/5 bg-gray-50 hover:bg-blue-500 hover:text-white transition">
                    <MdRefresh className="w-4 h-4" />
                </button>
                <button onClick={onAdd} className="p-2 rounded-full border border-black/5 bg-gray-50 hover:bg-blue-500 hover:text-white transition">
                    <MdAdd className="w-4 h-4" />
                </button>
            </div>
        </aside>
    );
};