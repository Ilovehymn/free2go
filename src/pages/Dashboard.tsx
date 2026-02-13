import React from 'react';
import { Button } from '../components/ui/Button';
import { ShieldAlert, Map as MapIcon, User } from 'lucide-react';

interface DashboardProps {
    onStartEncounter: () => void;
    onNavigateToMap: () => void;
    onNavigateToProfile: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartEncounter, onNavigateToMap, onNavigateToProfile }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-bold text-white tracking-tight">Free2Go</h1>
                <p className="text-slate-400">protecting your rights on the road</p>
            </div>

            <div className="w-full max-w-xs space-y-4">
                <Button
                    variant="destructive"
                    className="w-full h-16 text-lg font-bold shadow-lg shadow-red-600/20"
                    onClick={onStartEncounter}
                >
                    <ShieldAlert className="mr-2 h-6 w-6" />
                    Start Encounter
                </Button>

                <Button
                    variant="secondary"
                    className="w-full h-14 text-base"
                    onClick={onNavigateToMap}
                >
                    <MapIcon className="mr-2 h-5 w-5" />
                    View Map
                </Button>

                <Button
                    variant="ghost"
                    className="w-full"
                    onClick={onNavigateToProfile}
                >
                    <User className="mr-2 h-4 w-4" />
                    Profile
                </Button>
            </div>
        </div>
    );
};
