import React from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-2 sm:px-6">
            <div className="absolute inset-0" onClick={onClose} />
            <div className="relative z-10 w-full max-w-3xl max-h-[90vh] bg-transparent flex items-center justify-center rounded-xl overflow-auto shadow-2xl">
                <button
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white text-2xl sm:text-3xl z-20 bg-black/60 rounded-full px-2 sm:px-3 py-1 hover:bg-black/90 transition focus:outline-none"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    &times;
                </button>
                <div className="w-full h-full flex items-center justify-center p-2 sm:p-6">
                    <div className="w-full h-full flex items-center justify-center">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
