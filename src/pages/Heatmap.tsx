import React from 'react';

export const Heatmap: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">Live Incident Map</h2>
            <div className="w-full h-64 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700">
                <p className="text-slate-500">Map Visualization Placeholder</p>
            </div>
        </div>
    );
};
