import React from 'react';
import { Button } from '../components/ui/Button';

interface OnboardingProps {
    onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in">
            <h1 className="text-3xl font-bold text-white mb-4">Welcome to Free2Go</h1>
            <p className="text-slate-300 mb-8 max-w-sm">
                Your personal legal assistant for traffic stops. Record encounters, get real-time legal advice, and know your rights.
            </p>
            <Button onClick={onComplete} size="lg" className="w-full max-w-xs">
                Get Started
            </Button>
        </div>
    );
};
