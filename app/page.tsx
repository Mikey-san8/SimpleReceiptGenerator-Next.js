"use client";

import { useReceiptGenerator } from "@/hooks/useReceiptGenerator";
import { generateReceiptText, downloadReceipt } from "@/utils/receiptUtils";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { ItemList } from "@/components/ItemList";
import { ReceiptPreview } from "@/components/ReceiptPreview";
import { Footer } from "@/components/Footer";

export default function Home() {
  const {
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
  } = useReceiptGenerator();

  const receiptText = generateReceiptText(storeName, storeLocation, items);

  const handleGenerate = () => {
    downloadReceipt(receiptText);
  };

  return (
    <div className="flex flex-col h-screen bg-white/80">
      <Header />

      <div className="container mx-auto flex flex-1 gap-6 my-20">
        <Sidebar
          storeName={storeName}
          setStoreName={setStoreName}
          storeLocation={storeLocation}
          setStoreLocation={setStoreLocation}
          newItemName={newItemName}
          setNewItemName={setNewItemName}
          newItemPrice={newItemPrice}
          setNewItemPrice={setNewItemPrice}
          onAdd={handleAdd}
          onClear={handleClear} />

        <ItemList
          items={items}
          editingId={editingId}
          editingName={editingName}
          setEditingName={setEditingName}
          editingPrice={editingPrice}
          setEditingPrice={setEditingPrice}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onSave={handleSave}
          onCancelEdit={() => setEditingId(null)}
          onGenerate={handleGenerate} />

        <ReceiptPreview receiptText={receiptText} />
      </div>
      <Footer />
    </div>
  );
}