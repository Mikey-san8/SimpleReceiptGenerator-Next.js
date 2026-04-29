"use client";

interface ReceiptPreviewProps {
    receiptText: string;
}

export const ReceiptPreview = ({ receiptText }: ReceiptPreviewProps) => {
    return (
        <div className="flex flex-col justify-center h-fit max-w-72 w-full p-12 rounded-lg shadow-lg bg-white/90">
            <label className="text-lg font-bold">RECEIPT PREVIEW</label>
            <div className="flex flex-col mt-4">
                <p className="text-sm whitespace-pre-wrap">{receiptText}</p>
            </div>
        </div>
    );
};