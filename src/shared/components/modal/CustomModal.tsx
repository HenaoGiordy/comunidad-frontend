import type { ReactNode } from 'react';
import './CustomModal.css';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
}

export function CustomModal({ isOpen, onClose, title, children }: ModalProps) {
    
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {title && (
                    <div className="modal-header">
                        <h3>{title}</h3>
                        <button className="modal-close" onClick={onClose}>✕</button>
                    </div>
                )}
                {children}
            </div>
        </div>
    );
}