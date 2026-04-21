
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Mic2, 
    Globe, 
    User, 
    Settings2, 
    FileText, 
    Sparkles, 
    Play, 
    Pause, 
    Download, 
    Info, 
    CheckCircle2,
    Volume2,
    Zap,
    Cpu,
    Dna,
    Activity,
    Lock
} from 'lucide-react';
import { SamVOStudioProject, AudioFile } from '../types';
import { generateSpeech, generateVOScript } from '../services/geminiService';
import { SAM_VO_DIALECTS, SAM_VO_VOICES } from '../constants';
import { decodeBase64, decodeAudioData, pcmToWavBlob } from '../utils';

interface SamVOStudioProps {
    project: SamVOStudioProject;
    setProject: React.Dispatch<React.SetStateAction<SamVOStudioProject>>;
}

const SamVOStudio: React.FC<SamVOStudioProps> = ({ project, setProject }) => {
    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);
    const previewAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);

    // Initialize AudioContext
    useEffect(() => {
        if (!audioContextRef.current && typeof window !== 'undefined') {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
        return () => {
            audioSourceRef.current?.stop();
            previewAudioSourceRef.current?.stop();
        };
    }, []);

    const playAudio = useCallback(async (audioFile: AudioFile) => {
        if (!audioContextRef.current) return;
        
        if (project.isPlaying && audioSourceRef.current) {
            audioSourceRef.current.stop();
            setProject(s => ({ ...s, isPlaying: false }));
            return;
        }

        audioSourceRef.current?.stop();
        setProject(s => ({ ...s, isPlaying: true }));

        const audioCtx = audioContextRef.current;
        const pcmBytes = decodeBase64(audioFile.base64);
        const audioBuffer = await decodeAudioData(pcmBytes, audioCtx, 24000, 1);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        source.start();
        
        source.onended = () => {
            setProject(s => ({ ...s, isPlaying: false }));
            audioSourceRef.current = null;
        };
        audioSourceRef.current = source;
    }, [project.isPlaying, setProject]);

    const handlePreviewVoice = useCallback(async (e: React.MouseEvent, voiceId: string) => {
        e.stopPropagation();
        
        if (project.previewPlayingVoiceId === voiceId && previewAudioSourceRef.current) {
            previewAudioSourceRef.current.stop();
            setProject(s => ({ ...s, previewPlayingVoiceId: null }));
            return;
        }

        previewAudioSourceRef.current?.stop();
        setProject(s => ({ ...s, previewLoadingVoiceId: voiceId, previewPlayingVoiceId: null, error: null }));

        try {
            const voice = SAM_VO_VOICES.find(v => v.id === voiceId);
            if (!voice) return;

            const sampleText = "مرحباً بك في ستوديو سام الهندسي الصوتي، هذا تجربة للصوت المختار.";
            const audio = await generateSpeech(sampleText, `in ${project.selectedDialect} dialect`, voice.name);
            
            if (!audioContextRef.current) return;
            const audioCtx = audioContextRef.current;
            const pcmBytes = decodeBase64(audio.base64);
            const audioBuffer = await decodeAudioData(pcmBytes, audioCtx, 24000, 1);
            
            const source = audioCtx.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioCtx.destination);
            
            setProject(s => ({ ...s, previewLoadingVoiceId: null, previewPlayingVoiceId: voiceId }));
            source.start();
            
            source.onended = () => {
                setProject(s => ({ ...s, previewPlayingVoiceId: null }));
                previewAudioSourceRef.current = null;
            };
            previewAudioSourceRef.current = source;
        } catch (err) {
            setProject(s => ({ ...s, previewLoadingVoiceId: null, error: "فشل في معاينة الصوت" }));
        }
    }, [project.selectedDialect, project.previewPlayingVoiceId, setProject]);

    const handleGenerateScript = async () => {
        if (!project.inputText.trim()) return;
        setProject(s => ({ ...s, isGeneratingScript: true, error: null }));
        try {
            const settingsForA = {
                tone: project.settings.tone,
                emotion: project.settings.emotion,
                purpose: project.settings.purpose,
                dialect: project.selectedDialect
            };
            const script = await generateVOScript(project.inputText, settingsForA);
            setProject(s => ({ ...s, finalScript: script, isGeneratingScript: false }));
        } catch (err) {
            setProject(s => ({ ...s, isGeneratingScript: false, error: "فشل في توليد السكربت" }));
        }
    };

    const handleGenerateAudio = async () => {
        const scriptToUse = project.finalScript.trim() || project.inputText.trim();
        if (!scriptToUse || !project.selectedVoiceId) return;

        setProject(s => ({ ...s, isLoading: true, error: null }));
        try {
            const voice = SAM_VO_VOICES.find(v => v.id === project.selectedVoiceId);
            if (!voice) throw new Error("Voice not found");

            const styleInstructions = `${project.settings.tone}, ${project.settings.emotion}, ${project.settings.depth} depth, in ${project.selectedDialect} dialect. Purpose: ${project.settings.purpose}`;
            const audio = await generateSpeech(scriptToUse, styleInstructions, voice.name);
            setProject(s => ({ ...s, generatedAudio: audio, isLoading: false }));
        } catch (err) {
            setProject(s => ({ ...s, isLoading: false, error: "فشل في توليد الصوت النهائي" }));
        }
    };

    const handleDownload = useCallback(() => {
        if (!project.generatedAudio || !audioContextRef.current) return;
        // Simplified download logic for brevity
        const audioFile = project.generatedAudio;
        const pcmBytes = decodeBase64(audioFile.base64);
        decodeAudioData(pcmBytes, audioContextRef.current, 24000, 1).then(audioBuffer => {
            const pcmFloat32 = audioBuffer.getChannelData(0);
            const wavBlob = pcmToWavBlob(pcmFloat32, 24000, 1);
            const url = URL.createObjectURL(wavBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `sam-vo-master-${Date.now()}.wav`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }, [project.generatedAudio]);

    const filteredVoices = SAM_VO_VOICES.filter(v => 
        v.dialect === project.selectedDialect &&
        v.gender === project.selectedGender && 
        v.age === project.selectedAge
    );

    // Reset selected voice if it's no longer in the filtered list
    useEffect(() => {
        if (project.selectedVoiceId) {
            const voiceExists = filteredVoices.some(v => v.id === project.selectedVoiceId);
            if (!voiceExists) {
                setProject(s => ({ ...s, selectedVoiceId: null }));
            }
        }
    }, [project.selectedDialect, project.selectedAge, project.selectedGender]);

    return (
        <div className="w-full max-w-[1400px] mx-auto p-4 md:p-8 space-y-12 font-tajawal rtl" dir="rtl">
            
            {/* Header */}
            <div className="flex flex-col items-center text-center space-y-2 mb-16">
                <div className="flex items-center gap-4 mb-2">
                    <h1 className="text-4xl md:text-6xl font-black text-yellow-500 tracking-tighter uppercase italic">ستوديو SAM VO</h1>
                    <div className="p-3 bg-yellow-500 rounded-2xl">
                        <Mic2 size={32} className="text-black" />
                    </div>
                </div>
                <p className="text-sm md:text-md font-bold text-white/50 tracking-[0.3em] uppercase">PROFESSIONAL ARABIC VOICE ENGINE</p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent mt-4"></div>
            </div>

            {/* Section 1: Dialect Selection */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 border-r-4 border-yellow-500 pr-4">
                    <Globe className="text-yellow-500" size={24} />
                    <h2 className="text-xl font-bold text-white uppercase tracking-wider">1. منصة اختيار اللهجات</h2>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {SAM_VO_DIALECTS.map((dialect) => (
                        <motion.button
                            key={dialect.label}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setProject(s => ({ ...s, selectedDialect: dialect.label }))}
                            className={`relative text-right p-4 rounded-3xl border transition-all duration-300 flex flex-col gap-2 h-full ${
                                project.selectedDialect === dialect.label 
                                ? 'bg-yellow-500/10 border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.1)]' 
                                : 'bg-black/40 border-white/10 hover:border-white/20'
                            }`}
                        >
                            {project.selectedDialect === dialect.label && (
                                <div className="absolute top-3 left-3">
                                    <CheckCircle2 size={16} className="text-yellow-500" />
                                </div>
                            )}
                            <span className={`text-lg font-bold leading-none ${project.selectedDialect === dialect.label ? 'text-yellow-500' : 'text-white'}`}>
                                {dialect.label}
                            </span>
                            <span className="text-[10px] leading-tight text-white/40 font-medium">
                                {dialect.description}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </section>

            {/* Section 2: Filters & Voice Talent */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Filters */}
                <div className="lg:col-span-3 space-y-8">
                    <section className="space-y-4">
                        <div className="flex items-center gap-2 border-r-4 border-yellow-500 pr-4 mb-6">
                            <User className="text-yellow-500" size={24} />
                            <h2 className="text-xl font-bold text-white uppercase tracking-wider">2. الفئة العمرية والنوع</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-yellow-500/50 uppercase tracking-widest mr-2">الفئة العمرية</label>
                                <div className="flex flex-wrap gap-2">
                                    {(['Adult', 'Elderly', 'Cartoon'] as const).map(age => (
                                        <button
                                            key={age}
                                            onClick={() => setProject(s => ({ ...s, selectedAge: age }))}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                                project.selectedAge === age 
                                                ? 'bg-yellow-500 text-black' 
                                                : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                                            }`}
                                        >
                                            {age === 'Adult' ? 'بالغ' : age === 'Elderly' ? 'كبار السن' : 'شخصية كارتونية'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-yellow-500/50 uppercase tracking-widest mr-2">الجنس</label>
                                <div className="flex gap-2 p-1 bg-black/40 rounded-2xl w-fit">
                                    {(['Male', 'Female'] as const).map(gender => (
                                        <button
                                            key={gender}
                                            onClick={() => setProject(s => ({ ...s, selectedGender: gender }))}
                                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                                                project.selectedGender === gender 
                                                ? 'bg-yellow-500 text-black' 
                                                : 'text-white/40 hover:text-white'
                                            }`}
                                        >
                                            {gender === 'Male' ? 'ذكر' : 'أنثى'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Voice Talents */}
                <div className="lg:col-span-9">
                    <section className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 border-r-4 border-yellow-500 pr-4">
                                <Settings2 className="text-yellow-500" size={24} />
                                <h2 className="text-xl font-bold text-white uppercase tracking-wider">معرض النخب الصوتية</h2>
                            </div>
                            <span className="text-xs text-white/20 font-bold bg-white/5 px-4 py-1 rounded-full uppercase tracking-widest">
                                {filteredVoices.length} متاح حالياً
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredVoices.map((voice) => (
                                <motion.div
                                    key={voice.id}
                                    layout
                                    onClick={() => setProject(s => ({ ...s, selectedVoiceId: voice.id }))}
                                    className={`glass-card rounded-[2.5rem] p-6 border transition-all cursor-pointer relative group overflow-hidden ${
                                        project.selectedVoiceId === voice.id 
                                        ? 'border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.15)] ring-2 ring-yellow-500/20' 
                                        : 'border-white/5 hover:border-white/20'
                                    }`}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-yellow-500/10 transition-colors">
                                            <Mic2 size={24} className={project.selectedVoiceId === voice.id ? 'text-yellow-500' : 'text-white/40'} />
                                        </div>
                                        <div className="text-left">
                                            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-white/30 uppercase tracking-widest">
                                                {voice.category}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-1 mb-4">
                                        <h3 className={`text-2xl font-black tracking-tight ${project.selectedVoiceId === voice.id ? 'text-yellow-500' : 'text-white'}`}>
                                            {voice.label}
                                        </h3>
                                        <p className="text-xs text-white/30 font-bold uppercase tracking-widest">{voice.name} Pro</p>
                                    </div>

                                    <p className="text-xs text-white/40 leading-relaxed font-medium mb-6 line-clamp-3">
                                        {voice.description}
                                    </p>

                                    <button 
                                        onClick={(e) => handlePreviewVoice(e, voice.id)}
                                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                                            project.previewPlayingVoiceId === voice.id 
                                            ? 'bg-red-500/20 text-red-500' 
                                            : 'bg-white/5 hover:bg-white/10 text-white/60'
                                        }`}
                                    >
                                        {project.previewLoadingVoiceId === voice.id ? (
                                            <Activity size={14} className="animate-pulse" />
                                        ) : project.previewPlayingVoiceId === voice.id ? (
                                            <>
                                                <Pause size={14} fill="currentColor" />
                                                إيقاف المعاينة
                                            </>
                                        ) : (
                                            <>
                                                <Play size={14} fill="currentColor" />
                                                استعراض الصوت
                                            </>
                                        )}
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            {/* Section 3: Room Controls */}
            <section className="space-y-8">
                <div className="flex items-center gap-2 border-r-4 border-yellow-500 pr-4 mb-8">
                    <Volume2 className="text-yellow-500" size={24} />
                    <h2 className="text-xl font-bold text-white uppercase tracking-wider">3. غرفة التحكم والمعالجة</h2>
                </div>

                <div className="glass-card rounded-[3rem] p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {/* Control Columns */}
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Zap size={14} className="text-yellow-500" /> سرعة الإلقاء
                                </label>
                                <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-2xl">
                                    {(['Slow', 'Medium', 'Fast'] as const).map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => setProject(p => ({ ...p, settings: { ...p.settings, speed: s } }))}
                                            className={`py-2 rounded-xl text-[10px] font-black uppercase transition-all ${project.settings.speed === s ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {s === 'Slow' ? 'بطيئة' : s === 'Medium' ? 'متوسطة' : 'سريعة'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Cpu size={14} className="text-yellow-500" /> قوة التأثير الدرامي
                                </label>
                                <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-2xl">
                                    {(['Low', 'Medium', 'High'] as const).map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => setProject(p => ({ ...p, settings: { ...p.settings, intensity: s } }))}
                                            className={`py-2 rounded-xl text-[10px] font-black uppercase transition-all ${project.settings.intensity === s ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {s === 'Low' ? 'خفيف' : s === 'Medium' ? 'متوسط' : 'قوي'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Volume2 size={14} className="text-yellow-500" /> مستوى الاشتعال
                                </label>
                                <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-2xl">
                                    {(['Calm', 'Moderate', 'Intense'] as const).map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => setProject(p => ({ ...p, settings: { ...p.settings, emotion: s } }))}
                                            className={`py-2 rounded-xl text-[10px] font-black uppercase transition-all ${project.settings.emotion === s ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {s === 'Calm' ? 'هادئ' : s === 'Moderate' ? 'متوسط' : 'إلقاء قوي'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Dna size={14} className="text-yellow-500" /> طبقة الصوت
                                </label>
                                <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-2xl">
                                    {(['Light', 'Medium', 'Deep'] as const).map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => setProject(p => ({ ...p, settings: { ...p.settings, depth: s } }))}
                                            className={`py-2 rounded-xl text-[10px] font-black uppercase transition-all ${project.settings.depth === s ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {s === 'Light' ? 'منخفضة' : s === 'Medium' ? 'متوسطة' : 'عالية'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Activity size={14} className="text-yellow-500" /> درجة حرارة الصوت
                                </label>
                                <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-2xl">
                                    {(['Warm', 'Balanced', 'Sharp'] as const).map(s => (
                                        <button 
                                            key={s}
                                            onClick={() => setProject(p => ({ ...p, settings: { ...p.settings, tone: s } }))}
                                            className={`py-2 rounded-xl text-[10px] font-black uppercase transition-all ${project.settings.tone === s ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {s === 'Warm' ? 'دافئ' : s === 'Balanced' ? 'متوازن' : 'حاد'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Info size={14} className="text-yellow-500" /> الغرض من الصوت (اختياري)
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {['إعلان', 'قصصي', 'توعوي', 'إيجابي', 'تعليمي'].map(p => (
                                        <button 
                                            key={p}
                                            onClick={() => setProject(s => ({ ...s, settings: { ...s.settings, purpose: p } }))}
                                            className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase transition-all border ${project.settings.purpose === p ? 'bg-white/10 border-white/20 text-white' : 'bg-transparent border-white/10 text-white/20 hover:text-white/40'}`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-4">
                         <button className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white/40 hover:text-white transition-all text-sm font-black uppercase tracking-widest group">
                            <Lock size={18} className="group-hover:text-yellow-500 transition-colors" /> تثبيت الصوت
                        </button>
                        <button className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white/40 transition-all text-sm font-black uppercase tracking-widest opacity-50 cursor-not-allowed">
                            بصمة الصوت
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 4: Script & Generation */}
            <section className="space-y-8">
                <div className="flex items-center gap-2 border-r-4 border-yellow-500 pr-4 mb-8">
                    <FileText className="text-yellow-500" size={24} />
                    <h2 className="text-xl font-bold text-white uppercase tracking-wider">4. منصة النص والسكربت</h2>
                </div>

                <div className="glass-card rounded-[3rem] p-8 md:p-12 overflow-hidden relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="text-xs font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">مجموعة الفكرة</label>
                            <textarea 
                                value={project.inputText}
                                onChange={(e) => setProject(s => ({ ...s, inputText: e.target.value }))}
                                placeholder="ابدأ بكتابة فكرتك هنا..."
                                className="w-full h-64 bg-black/40 border border-white/5 rounded-[2rem] p-8 text-white text-lg leading-relaxed placeholder:text-white/10 focus:outline-none focus:border-yellow-500/50 transition-all resize-none"
                            />
                        </div>
                        <div className="space-y-4 relative">
                            <label className="text-xs font-black text-white/20 uppercase tracking-[0.2em] flex items-center gap-2">المسودة النهائية</label>
                            <textarea 
                                value={project.finalScript}
                                readOnly
                                placeholder="سيظهر النص المعالج هنا للاخراج النهائي..."
                                className="w-full h-64 bg-black/40 border border-white/5 rounded-[2rem] p-8 text-white/60 text-lg leading-relaxed placeholder:text-white/10 focus:outline-none resize-none"
                            />
                            <div className="absolute bottom-6 left-6">
                                <button 
                                    onClick={handleGenerateScript}
                                    disabled={project.isGeneratingScript || !project.inputText.trim()}
                                    className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white transition-all flex items-center gap-2 disabled:opacity-30"
                                >
                                    {project.isGeneratingScript ? <Activity className="animate-pulse" size={16} /> : <Zap size={16} className="text-yellow-500" />}
                                    تحسين النص ذكياً
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final Generate Button */}
            <div className="flex flex-col items-center py-12">
                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(234,179,8,0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleGenerateAudio}
                    disabled={project.isLoading || !project.selectedVoiceId || (!project.inputText.trim() && !project.finalScript.trim())}
                    className="group relative px-20 py-8 bg-yellow-500 rounded-full flex items-center gap-6 shadow-[0_20px_40px_rgba(234,179,8,0.2)] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    <div className="flex items-center gap-4">
                        <span className="text-3xl font-black text-black uppercase tracking-tighter">توليد الصوت النهائي</span>
                        {project.isLoading ? (
                            <Activity className="text-black animate-pulse" size={32} />
                        ) : (
                            <div className="w-4 h-4 rounded-full bg-black animate-ping"></div>
                        )}
                    </div>
                </motion.button>
                
                <AnimatePresence>
                    {project.generatedAudio && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-12 glass-card rounded-[3rem] p-8 w-full max-w-2xl bg-gradient-to-b from-yellow-500/5 to-transparent border-yellow-500/20"
                        >
                            <div className="flex flex-col items-center gap-8">
                                <div className="text-center space-y-1">
                                    <h3 className="text-3xl font-black text-white uppercase">الإنتاج جاهز للتحميل</h3>
                                    <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Master Studio Quality: 24KHz / High Fidelity</p>
                                </div>
                                
                                <div className="flex items-center gap-4">
                                    <button 
                                        onClick={() => playAudio(project.generatedAudio!)}
                                        className="w-20 h-20 rounded-full bg-yellow-500 flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-yellow-500/30"
                                    >
                                        {project.isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="translate-x-1" />}
                                    </button>
                                    <button 
                                        onClick={handleDownload}
                                        className="px-10 py-5 bg-white/5 border border-white/10 rounded-[2rem] text-sm font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all flex items-center gap-3"
                                    >
                                        <Download size={20} className="text-yellow-500" /> تحميل بصيغة .WAV
                                    </button>
                                </div>

                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative">
                                    <motion.div 
                                        className="absolute top-0 left-0 h-full bg-yellow-500"
                                        animate={{ x: project.isPlaying ? ["0%", "100%"] : "0%" }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                        style={{ width: '30%' }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Error Message */}
            <AnimatePresence>
                {project.error && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed bottom-12 right-12 glass-card border-red-500/50 bg-red-500/10 p-6 rounded-[2rem] flex items-center gap-4 z-[100]"
                    >
                        <div className="p-2 bg-red-500 rounded-full">
                            <Info size={20} className="text-white" />
                        </div>
                        <p className="text-red-500 font-bold text-sm uppercase tracking-wider">{project.error}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer / Studios Preview */}
            <div className="flex flex-col items-center space-y-12 pb-20">
                <div className="text-center space-y-2">
                    <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter">Studios</h3>
                    <p className="text-xs text-white/30 font-bold uppercase tracking-[0.4em]">أدوات الإنتاج المتخصصة</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
                    {[
                        { title: 'Transcript Studio', icon: Mic2, color: 'emerald' },
                        { title: 'Podcast Studio', icon: Activity, color: 'purple' },
                        { title: 'Audiobook Studio', icon: FileText, color: 'blue' }
                    ].map(studio => (
                        <div key={studio.title} className="glass-card rounded-[2.5rem] p-8 border-white/5 flex flex-col items-center gap-4 opacity-40 hover:opacity-100 transition-all cursor-pointer group">
                            <div className={`p-4 rounded-2xl group-hover:bg-${studio.color}-500/20 transition-colors`}>
                                <studio.icon className={`text-${studio.color}-500`} size={24} />
                            </div>
                            <span className="text-xs font-bold text-white/40 group-hover:text-white uppercase tracking-widest transition-colors">{studio.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Global Overlay Stylings (Internal to component) */}
            <style>{`
                .font-tajawal { font-family: 'Tajawal', sans-serif; }
                [dir="rtl"] .text-right { text-align: right; }
                .line-clamp-3 {
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
};

export default SamVOStudio;
