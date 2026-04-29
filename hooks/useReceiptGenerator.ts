import { useState } from "react";
import { Item } from "@/types";

export const useReceiptGenerator = () => {
    const [storeName, setStoreName] = useState("");
    const [storeLocation, setStoreLocation] = useState("");
    const [items, setItems] = useState<Item[]>([]);
    const [newItemName, setNewItemName] = useState("");
    const [newItemPrice, setNewItemPrice] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");
    const [editingPrice, setEditingPrice] = useState("");

    const handleAdd = () => {
        if (!newItemName || !newItemPrice) return;
        const item: Item = {
            id: Date.now(),
            name: newItemName,
            price: parseFloat(newItemPrice),
        };
        setItems([...items, item]);
        setNewItemName("");
        setNewItemPrice("");
    };

    const handleClear = () => {
        setStoreName("");
        setStoreLocation("");
        setNewItemName("");
        setNewItemPrice("");
    };

    const handleDelete = (id: number) => {
        setItems(items.filter((item) => item.id !== id));
    };

    const handleEdit = (item: Item) => {
        setEditingId(item.id);
        setEditingName(item.name);
        setEditingPrice(item.price.toString());
    };

    const handleSave = (id: number) => {
        setItems(
            items.map((item) =>
                item.id === id
                    ? { ...item, name: editingName, price: parseFloat(editingPrice) }
                    : item
            )
        );
        setEditingId(null);
    };

    return {
        storeName,
        setStoreName,
        storeLocation,
        setStoreLocation,
        items,
        newItemName,
        setNewItemName,
        newItemPrice,
        setNewItemPrice,
        editingId,
        setEditingId,
        editingName,
        setEditingName,
        editingPrice,
        setEditingPrice,
        handleAdd,
        handleClear,
        handleDelete,
        handleEdit,
        handleSave,
    };
};