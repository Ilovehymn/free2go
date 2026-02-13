import React from 'react';
import { Button } from '../components/ui/Button';
import { User, Moon, Sun, Settings } from 'lucide-react';

interface ProfileProps {
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ isDarkMode, onToggleDarkMode }) => {
    return (
        <div className="flex flex-col min-h-screen p-6 animate-fade-in pt-20">
            <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center border-2 border-slate-700">
                    <User size={32} className="text-slate-400" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-white">Guest User</h1>
                    <p className="text-sm text-slate-500">Free Plan</p>
                </div>
            </div>

            <div className="space-y-6">
                <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Settings</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                            <div className="flex items-center gap-3">
                                {isDarkMode ? <Moon size={20} className="text-blue-400" /> : <Sun size={20} className="text-yellow-400" />}
                                <span className="text-sm font-medium text-white">Dark Mode</span>
                            </div>
                            <Button variant="ghost" size="sm" onClick={onToggleDarkMode}>
                                {isDarkMode ? 'On' : 'Off'}
                            </Button>
                        </div>
                    </div>
                </section>

                <Button variant="outline" className="w-full">
                    <Settings className="mr-2 h-4 w-4" /> Account Settings
                </Button>
            </div>
        </div>
    );
};
