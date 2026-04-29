"use client";

import { Item } from "@/types";
import { MdClose, MdEdit, MdOutlineCheck, MdOutlineShoppingCart } from "react-icons/md";

interface ItemListProps {
    items: Item[];
    editingId: number | null;
    editingName: string;
    setEditingName: (value: string) => void;
    editingPrice: string;
    setEditingPrice: (value: string) => void;
    onDelete: (id: number) => void;
    onEdit: (item: Item) => void;
    onSave: (id: number) => void;
    onCancelEdit: () => void;
    onGenerate: () => void;
}

export const ItemList = ({
    items,
    editingId,
    editingName,
    setEditingName,
    editingPrice,
    setEditingPrice,
    onDelete,
    onEdit,
    onSave,
    onCancelEdit,
    onGenerate,
}: ItemListProps) => {
    return (
        <main className="flex flex-col flex-1 p-12 rounded-lg shadow-lg bg-white/90">
            <label className="text-xl font-bold mb-2">ITEM LIST</label>
            {items.length < 1 && (
                <label className="text-sm text-gray-500">Items added will display here.</label>
            )}

            <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,180px))] gap-2 mt-2">
                {items.map((item) => (
                    <div key={item.id} className="relative flex flex-col p-6 border border-black/5 rounded-lg shadow-lg overflow-hidden">
                        <div className="absolute top-0 left-0 flex items-center gap-1 w-full p-2">
                            <MdOutlineShoppingCart className="w-4 h-4 mr-auto" />
                            <button
                                onClick={() => onEdit(item)}
                                className="p-1 rounded-full border border-black/5 bg-gray-50">
                                <MdEdit className="w-3 h-3" />
                            </button>
                            <button
                                onClick={() => onDelete(item.id)}
                                className="p-1 rounded-full border border-black/5 bg-red-500 text-white">
                                <MdClose className="w-3 h-3" />
                            </button>
                        </div>
                        <div className="flex items-center justify-center my-8">
                            <label className="text-xl font-semibold truncate">{item.name}</label>
                        </div>
                        <div className="absolute bottom-2 left-0 w-full flex items-center justify-between px-2">
                            <span className="text-xs text-gray-400">{item.id}</span>
                            <label className="text-sm">₱ {item.price.toFixed(2)}</label>
                        </div>

                        {editingId === item.id && (
                            <div className="fixed inset-0 bg-black/20 backdrop-blur-lg flex items-center justify-center p-8 z-10" onClick={onCancelEdit}>
                                <div className="relative flex flex-col gap-1 p-6 border border-black/5 bg-white/90 rounded-lg shadow-lg" onClick={(e) => e.stopPropagation()}>
                                    <div className="absolute top-0 left-0 p-2 w-full flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <MdEdit className="w-5 h-5" />
                                            <span className="text-xs text-gray-400">{item.id}</span>
                                        </div>
                                        <button
                                            onClick={onCancelEdit}
                                            className="p-1 rounded-full border border-black/5 bg-red-500 text-white">
                                            <MdClose className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <label className="text-sm font-semibold mt-6">Item name</label>
                                    <input
                                        type="text"
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                        className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
                                    <label className="text-sm font-semibold mt-2">Item Price</label>
                                    <input
                                        type="number"
                                        value={editingPrice}
                                        onChange={(e) => setEditingPrice(e.target.value)}
                                        min={0}
                                        className="py-1 px-2 border border-black/5 bg-gray-50 outline-none" />
                                    <div className="w-full flex gap-1 mt-4">
                                        <button
                                            onClick={() => onSave(item.id)}
                                            className="flex items-center justify-center w-full rounded py-1 bg-green-500 text-sm text-white hover:bg-green-600">
                                            <MdOutlineCheck className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {items.length > 0 && (
                <div className="flex items-center justify-between mt-auto">
                    <label className="text-sm text-gray-500">
                        After finalizing the list, click &quot;Generate Receipt&quot; to download your receipt.
                    </label>
                    <button
                        onClick={onGenerate}
                        className="text-white py-1 px-4 font-semibold bg-blue-500 border border-black/5 rounded hover:bg-blue-600 transition">
                        GENERATE RECEIPT
                    </button>
                </div>
            )}
        </main>
    );
};