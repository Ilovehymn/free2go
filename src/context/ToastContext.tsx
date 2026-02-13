import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ToastContextType {
    toast: (options: { title: string; description?: string; variant?: 'default' | 'destructive' | 'success' | 'warning' | 'error' }) => void;
    addToast: (message: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<any[]>([]);

    const toast = ({ title, description, variant = 'default' }: { title: string; description?: string; variant?: 'default' | 'destructive' | 'success' | 'warning' | 'error' }) => {
        const id = Date.now();
        const newToast = { id, title, description, variant };
        setToasts((prev) => [...prev, newToast]);

        // Auto dismiss
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    };

    const addToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
        let variant: 'default' | 'destructive' | 'success' | 'warning' | 'error' = 'default';
        if (type === 'error') variant = 'destructive';
        if (type === 'success') variant = 'success';
        if (type === 'warning') variant = 'warning';
        // 'info' can map to 'default' or a new 'info' variant if added

        toast({ title: message, variant });
    };

    const getVariantClasses = (variant: string) => {
        switch (variant) {
            case 'destructive':
                return 'bg-red-600 text-white border-red-700';
            case 'success':
                return 'bg-green-600 text-white border-green-700';
            case 'warning':
                return 'bg-yellow-500 text-slate-900 border-yellow-600';
            case 'error': // Assuming 'error' maps to 'destructive' for now, or could be a distinct style
                return 'bg-red-600 text-white border-red-700';
            default:
                return 'bg-white text-slate-900 border-slate-200';
        }
    };

    return (
        <ToastContext.Provider value={{ toast, addToast }}>
            {children}
            <div className="fixed top-0 right-0 p-4 z-50 flex flex-col gap-2">
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        className={`p-4 rounded-md shadow-lg min-w-[300px] border ${t.variant === 'destructive'
                            ? 'bg-red-600 text-white border-red-700'
                            : 'bg-white text-slate-900 border-slate-200'
                            }`}
                    >
                        <h4 className="font-semibold text-sm">{t.title}</h4>
                        {t.description && <p className="text-sm opacity-90">{t.description}</p>}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
