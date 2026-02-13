import React from 'react';
import { Book } from 'lucide-react';

export const LegalLibrary: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen p-6 animate-fade-in pt-20">
            <div className="flex items-center gap-3 mb-6">
                <Book className="text-blue-500" size={24} />
                <h1 className="text-2xl font-bold text-white">Know Your Rights</h1>
            </div>

            <div className="space-y-4">
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
                    <h3 className="font-semibold text-white mb-1">Fourth Amendment</h3>
                    <p className="text-sm text-slate-400">Protection against unreasonable searches and seizures.</p>
                </div>
                <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
                    <h3 className="font-semibold text-white mb-1">Fifth Amendment</h3>
                    <p className="text-sm text-slate-400">Right to remain silent.</p>
                </div>
            </div>
        </div>
    );
};
