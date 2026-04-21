
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic2, 
  BookOpen, 
  Podcast, 
  FileAudio, 
  Play, 
  Pause, 
  Download, 
  Plus, 
  Trash2, 
  Wand2, 
  Music, 
  Volume2, 
  Settings2,
  ChevronRight,
  History,
  AlertCircle,
  Loader2,
  Save
} from 'lucide-react';
import { 
    AdvancedVoiceStudioProject, 
    AudiobookScene, 
    PodcastScene, 
    PodcastRole,
    AudioFile
} from '../types';
import { generateSpeech } from '../services/geminiService';
import { VOICES } from '../constants';
import { decodeBase64, decodeAudioData, pcmToWavBlob } from '../utils';

interface AdvancedVoiceStudioProps {
  project: AdvancedVoiceStudioProject;
  setProject: React.Dispatch<React.SetStateAction<AdvancedVoiceStudioProject>>;
}

const AdvancedVoiceStudio: React.FC<AdvancedVoiceStudioProps> = ({ project, setProject }) => {
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
    const [currentlyPlayingId, setCurrentlyPlayingId] = useState<string | null>(null);

    // Initialize AudioContext
    useEffect(() => {
        if (!audioContextRef.current && typeof window !== 'undefined') {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        return () => {
            audioSourceRef.current?.stop();
        };
    }, []);

    const playAudio = useCallback(async (id: string, audioFile: AudioFile) => {
        if (!audioContextRef.current) return;
        
        if (currentlyPlayingId === id && audioSourceRef.current) {
            audioSourceRef.current.stop();
            setCurrentlyPlayingId(null);
            return;
        }

        audioSourceRef.current?.stop();
        setCurrentlyPlayingId(id);

        const audioCtx = audioContextRef.current;
        const pcmBytes = decodeBase64(audioFile.base64);
        const audioBuffer = await decodeAudioData(pcmBytes, audioCtx, 24000, 1);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
        
        source.onended = () => {
            setCurrentlyPlayingId(null);
            audioSourceRef.current = null;
        };
        audioSourceRef.current = source;
    }, [currentlyPlayingId]);

    const handleDownload = useCallback(async (audioFile: AudioFile, filename: string) => {
        if (!audioContextRef.current) return;
        const pcmBytes = decodeBase64(audioFile.base64);
        const audioBuffer = await decodeAudioData(pcmBytes, audioContextRef.current, 24000, 1);
        const pcmFloat32 = audioBuffer.getChannelData(0);
        const wavBlob = pcmToWavBlob(pcmFloat32, 24000, 1);
        const url = URL.createObjectURL(wavBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}.wav`;
        a.click();
        URL.revokeObjectURL(url);
    }, []);

    // --- MODE: STUDIO ---
    const generateStudioAudio = async () => {
        if (!project.studioText.trim()) return;
        setProject(s => ({ ...s, isLoading: true, error: null }));
        try {
            const audio = await generateSpeech(project.studioText, "Professional narration", project.studioVoice);
            setProject(s => ({ ...s, studioAudio: audio, isLoading: false }));
        } catch (err) {
            setProject(s => ({ ...s, isLoading: false, error: "Failed to generate studio audio" }));
        }
    };

    // --- MODE: AUDIOBOOK ---
    const addAudiobookScene = () => {
        const newScene: AudiobookScene = {
            id: Math.random().toString(36).substr(2, 9),
            text: '',
            voice: VOICES[0].value,
            audio: null,
            isLoading: false
        };
        setProject(s => ({ ...s, audiobookScenes: [...s.audiobookScenes, newScene] }));
    };

    const generateSceneAudio = async (sceneId: string) => {
        const scene = project.audiobookScenes.find(s => s.id === sceneId);
        if (!scene || !scene.text.trim()) return;

        setProject(s => ({
            ...s,
            audiobookScenes: s.audiobookScenes.map(sc => sc.id === sceneId ? { ...sc, isLoading: true } : sc)
        }));

        try {
            const audio = await generateSpeech(scene.text, "Natural reading", scene.voice);
            setProject(s => ({
                ...s,
                audiobookScenes: s.audiobookScenes.map(sc => sc.id === sceneId ? { ...sc, audio, isLoading: false } : sc)
            }));
        } catch (err) {
            setProject(s => ({
                ...s,
                audiobookScenes: s.audiobookScenes.map(sc => sc.id === sceneId ? { ...sc, isLoading: false } : sc),
                error: `Failed to generate audio for scene`
            }));
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto space-y-6">
            {/* Mode Switcher */}
            <div className="flex items-center gap-2 p-1 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl w-fit">
                {[
                    { id: 'studio', label: 'Studio VO', icon: Mic2 },
                    { id: 'audiobook', label: 'Audiobook', icon: BookOpen },
                    { id: 'podcast', label: 'Podcast Pro', icon: Podcast },
                    { id: 'transcript', label: 'Transcript', icon: FileAudio },
                ].map((mode) => (
                    <button
                        key={mode.id}
                        onClick={() => setProject(s => ({ ...s, mode: mode.id as any }))}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                            project.mode === mode.id 
                            ? 'bg-[var(--color-accent)] text-white shadow-lg' 
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                    >
                        <mode.icon size={16} />
                        {mode.label}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 space-y-6">
                    <AnimatePresence mode="wait">
                        {project.mode === 'studio' && (
                            <motion.div 
                                key="studio"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="glass-card rounded-[2rem] p-8 space-y-6 overflow-hidden relative"
                            >
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">Studio Voice Over</h2>
                                    <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
                                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                        Live Studio Mode
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="block text-xs font-black text-white/40 uppercase tracking-widest">Narration Script</label>
                                    <textarea 
                                        value={project.studioText}
                                        onChange={(e) => setProject(s => ({ ...s, studioText: e.target.value }))}
                                        placeholder="Paste your professional script here..."
                                        className="w-full h-48 bg-black/20 border border-white/5 rounded-2xl p-6 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--color-accent)]/50 transition-colors resize-none leading-relaxed text-lg"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-xs font-black text-white/40 uppercase tracking-widest">Select Narrative Voice</label>
                                        <select 
                                            value={project.studioVoice}
                                            onChange={(e) => setProject(s => ({ ...s, studioVoice: e.target.value }))}
                                            className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none"
                                        >
                                            {VOICES.map(v => <option key={v.value} value={v.value} className="bg-neutral-900">{v.label} ({v.gender})</option>)}
                                        </select>
                                    </div>
                                    <div className="flex flex-col justify-end">
                                        <button 
                                            onClick={generateStudioAudio}
                                            disabled={project.isLoading || !project.studioText.trim()}
                                            className="w-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-dark)] hover:scale-[1.02] active:scale-[0.98] transition-all py-3 rounded-xl font-black uppercase text-white flex items-center justify-center gap-3 disabled:opacity-50"
                                        >
                                            {project.isLoading ? <Loader2 className="animate-spin" /> : <Wand2 size={20} />}
                                            {project.isLoading ? "Mastering..." : "Generate Master"}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {project.mode === 'audiobook' && (
                            <motion.div 
                                key="audiobook"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-4"
                            >
                                <div className="glass-card rounded-[2rem] p-8 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h2 className="text-2xl font-black text-white uppercase tracking-tight">Audiobook Builder</h2>
                                        <button 
                                            onClick={addAudiobookScene}
                                            className="p-3 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent)]/20 transition-colors"
                                        >
                                            <Plus />
                                        </button>
                                    </div>
                                    <p className="text-sm text-white/40">Segment your content by chapter or speaker for complex narrations.</p>
                                </div>

                                <div className="space-y-4">
                                    {project.audiobookScenes.map((scene, idx) => (
                                        <motion.div 
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            key={scene.id}
                                            className="glass-card rounded-3xl p-6 border border-white/5 relative group"
                                        >
                                            <div className="flex gap-6">
                                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/20 font-black shrink-0">
                                                    {idx + 1}
                                                </div>
                                                <div className="flex-grow space-y-4">
                                                    <textarea 
                                                        value={scene.text}
                                                        onChange={(e) => setProject(s => ({
                                                            ...s,
                                                            audiobookScenes: s.audiobookScenes.map(sc => sc.id === scene.id ? { ...sc, text: e.target.value } : sc)
                                                        }))}
                                                        placeholder="Chapter content..."
                                                        className="w-full bg-transparent text-white placeholder:text-white/10 focus:outline-none resize-none min-h-[80px]"
                                                    />
                                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                                        <select 
                                                            value={scene.voice}
                                                            onChange={(e) => setProject(s => ({
                                                                ...s,
                                                                audiobookScenes: s.audiobookScenes.map(sc => sc.id === scene.id ? { ...sc, voice: e.target.value } : sc)
                                                            }))}
                                                            className="bg-white/5 border-none rounded-lg px-3 py-1 text-xs text-white/60 focus:outline-none"
                                                        >
                                                            {VOICES.map(v => <option key={v.value} value={v.value} className="bg-neutral-900">{v.label}</option>)}
                                                        </select>

                                                        <div className="flex items-center gap-2">
                                                            <button 
                                                                onClick={() => setProject(s => ({ ...s, audiobookScenes: s.audiobookScenes.filter(sc => sc.id !== scene.id) }))}
                                                                className="p-2 text-white/20 hover:text-red-500 transition-colors"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                            {scene.audio ? (
                                                                <div className="flex items-center gap-2">
                                                                    <button 
                                                                        onClick={() => playAudio(scene.id, scene.audio!)}
                                                                        className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20"
                                                                    >
                                                                        {currentlyPlayingId === scene.id ? <Pause size={16} /> : <Play size={16} />}
                                                                    </button>
                                                                    <button 
                                                                        onClick={() => handleDownload(scene.audio!, `Chapter-${idx+1}`)}
                                                                        className="p-2 bg-white/10 rounded-lg text-white hover:bg-white/20"
                                                                    >
                                                                        <Download size={16} />
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <button 
                                                                    onClick={() => generateSceneAudio(scene.id)}
                                                                    disabled={scene.isLoading || !scene.text.trim()}
                                                                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all disabled:opacity-30"
                                                                >
                                                                    {scene.isLoading ? <Loader2 size={14} className="animate-spin" /> : <Mic2 size={14} />}
                                                                    Generate
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                    {project.audiobookScenes.length === 0 && (
                                        <div className="p-12 text-center text-white/20 font-bold uppercase tracking-widest border-2 border-dashed border-white/10 rounded-[2rem]">
                                            Click + to start your audiobook
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}

                        {project.mode === 'podcast' && (
                            <motion.div 
                                key="podcast"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="glass-card rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]"
                            >
                                <div className="w-24 h-24 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-400/30">
                                    <Podcast className="text-purple-400" size={40} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">Podcast Creator Pro</h3>
                                    <p className="text-white/40 max-w-sm">Coming Soon: Automatic script generation for dual-speaker podcasts with natural dialogue flow.</p>
                                </div>
                            </motion.div>
                        )}
                        
                        {project.mode === 'transcript' && (
                            <motion.div 
                                key="transcript"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="glass-card rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]"
                            >
                                <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-400/30">
                                    <FileAudio className="text-emerald-400" size={40} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">AI Transcription</h3>
                                    <p className="text-white/40 max-w-sm">Coming Soon: High-fidelity audio transcription fueled by Gemini 1.5 Pro multimodal analysis.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Sidebar / Monitor */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-card rounded-[2rem] p-6 space-y-6 sticky top-24">
                        <div className="space-y-2">
                            <h3 className="text-xs font-black text-white/40 uppercase tracking-widest flex items-center gap-2">
                                <History size={14} /> Output Monitor
                            </h3>
                            <div className="h-px bg-white/10 w-full"></div>
                        </div>

                        <div className="space-y-4">
                            {project.mode === 'studio' && project.studioAudio && (
                                <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3">
                                    <div className="text-[10px] font-black text-[var(--color-accent)] uppercase">Latest Studio Master</div>
                                    <div className="flex items-center gap-3">
                                        <button 
                                            onClick={() => playAudio('master', project.studioAudio!)}
                                            className="w-12 h-12 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white"
                                        >
                                            {currentlyPlayingId === 'master' ? <Pause size={20} /> : <Play size={20} className="translate-x-0.5" />}
                                        </button>
                                        <div className="flex-grow">
                                            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div 
                                                    className="h-full bg-[var(--color-accent)]"
                                                    animate={currentlyPlayingId === 'master' ? { width: ['0%', '100%'] } : { width: '0%' }}
                                                    transition={currentlyPlayingId === 'master' ? { duration: 5, repeat: Infinity } : {}}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => handleDownload(project.studioAudio!, 'StudioMaster')}
                                        className="w-full flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-all"
                                    >
                                        <Download size={14} /> Export Quality
                                    </button>
                                </div>
                            )}

                            {project.mode === 'audiobook' && (
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-white/20 uppercase">Compilation Statistics</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                            <div className="text-lg font-black text-white">{project.audiobookScenes.length}</div>
                                            <div className="text-[10px] text-white/30 uppercase">Chapters</div>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                            <div className="text-lg font-black text-white">
                                                {project.audiobookScenes.filter(s => s.audio).length}
                                            </div>
                                            <div className="text-[10px] text-white/30 uppercase">Ready</div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex gap-3">
                                <AlertCircle className="text-yellow-500 shrink-0" size={16} />
                                <p className="text-[10px] text-yellow-500/80 leading-relaxed font-bold uppercase">
                                    AI VOICES ARE GENERATED AT 24KHZ HIGH FIDELITY. ENSURE YOUR MONITORING EQUIPMENT IS CALIBRATED.
                                </p>
                            </div>
                        </div>

                        <div className="pt-6">
                            <button className="w-full flex items-center justify-center gap-2 text-white/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">
                                <Settings2 size={14} /> Advanced Processing Settings
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {project.error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl flex items-center gap-2">
                    <AlertCircle size={18} />
                    <span className="text-sm font-bold uppercase">{project.error}</span>
                </div>
            )}
        </div>
    );
};

export default AdvancedVoiceStudio;
