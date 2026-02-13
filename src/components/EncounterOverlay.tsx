import React, { useState, useEffect } from 'react';
import { X, Mic, StopCircle, Shield, AlertTriangle } from 'lucide-react';
import { Button } from './ui/Button'; // Adjusted import path
import { motion, AnimatePresence } from 'framer-motion';

interface EncounterOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export const EncounterOverlay: React.FC<EncounterOverlayProps> = ({ isOpen, onClose }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState<string[]>([]);

    useEffect(() => {
        if (isOpen) {
            setIsRecording(true);
            // Simulate recording start
            setTranscript(["Recording started...", "Listening for officer interaction..."]);
        } else {
            setIsRecording(false);
            setTranscript([]);
        }
    }, [isOpen]);

    const toggleRecording = () => {
        setIsRecording(!isRecording);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-6"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white"
                    >
                        <X size={24} />
                    </button>

                    <div className="w-full max-w-md space-y-8 text-center">

                        <div className="flex flex-col items-center gap-4">
                            <div className={`p-6 rounded-full ${isRecording ? 'bg-red-500/20 animate-pulse' : 'bg-slate-800'}`}>
                                <Shield size={48} className={isRecording ? 'text-red-500' : 'text-slate-400'} />
                            </div>
                            <h2 className="text-2xl font-bold text-white">
                                {isRecording ? 'Encounter Active' : 'Encounter Paused'}
                            </h2>
                            <p className="text-slate-400 text-sm">
                                Audio is being recorded and analyzed by AI for legal protection.
                            </p>
                        </div>

                        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 h-64 overflow-y-auto text-left space-y-2">
                            {transcript.map((line, i) => (
                                <p key={i} className="text-slate-300 text-sm font-mono border-l-2 border-slate-700 pl-2">
                                    {line}
                                </p>
                            ))}
                            {isRecording && (
                                <div className="flex items-center gap-2 text-xs text-red-400 animate-pulse">
                                    <span className="w-2 h-2 rounded-full bg-red-500"></span> Recording...
                                </div>
                            )}
                        </div>

                        <div className="flex gap-4 w-full">
                            <Button
                                variant={isRecording ? "destructive" : "default"}
                                className="flex-1 h-14"
                                onClick={toggleRecording}
                            >
                                {isRecording ? (
                                    <>
                                        <StopCircle className="mr-2" /> Stop Recording
                                    </>
                                ) : (
                                    <>
                                        <Mic className="mr-2" /> Resume Recording
                                    </>
                                )}
                            </Button>
                        </div>

                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 flex gap-3 text-left">
                            <AlertTriangle className="text-yellow-500 shrink-0" size={20} />
                            <p className="text-xs text-yellow-200">
                                <strong>Keep your hands visible.</strong> Do not exit the vehicle unless instructed. You have the right to remain silent.
                            </p>
                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
