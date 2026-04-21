
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  AppView, 
  CreatorStudioProject, 
  PhotoshootDirectorProject, 
  PromptStudioProject,
  VoiceOverStudioProject,
  BrandingStudioProject,
  CampaignStudioProject,
  PlanStudioProject,
  EditStudioProject,
  StoryboardStudioProject,
  MarketingStudioProject,
  AdvancedVoiceStudioProject,
  SamVOStudioProject
} from './types';
import CreatorStudio from './components/CreatorStudio';
import PhotoshootDirector from './components/PhotoshootDirector';
import PromptStudio from './components/PromptStudio';
import VoiceOverStudio from './components/VoiceOverStudio';
import BrandingStudio from './components/BrandingStudio';
import CampaignStudio from './components/CampaignStudio';
import VideoStudio from './components/VideoStudio';
import PlanStudio from './components/PlanStudio';
import EditStudio from './components/EditStudio';
import StoryboardStudio from './components/StoryboardStudio';
import MarketingStudio from './components/MarketingStudio';
import AdvancedVoiceStudio from './components/AdvancedVoiceStudio';
import SamVOStudio from './components/SamVOStudio';
import TabBar from './components/TabBar';
import { LIGHTING_STYLES, CAMERA_PERSPECTIVES, VOICES } from './constants';

const LOGO_IMAGE_URL = "https://i.ibb.co/MDrpHPzS/Artboard-1.png";

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 11-1.414 0z" clipRule="evenodd" />
    </svg>
);

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const Typewriter = () => {
    const words = ["DESIGN", "STORYBOARD", "PHOTOSHOOT", "VOICE OVER"];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleType = () => {
            const fullWord = words[currentWordIndex % words.length];

            setCurrentText(prev => {
                if (isDeleting) {
                    return fullWord.substring(0, prev.length - 1);
                } else {
                    return fullWord.substring(0, prev.length + 1);
                }
            });

            if (isDeleting) {
                setTypingSpeed(75);
            } else {
                setTypingSpeed(150);
            }

            if (!isDeleting && currentText === fullWord) {
                setTypingSpeed(2000);
                setIsDeleting(true);
            } else if (isDeleting && currentText === "") {
                setIsDeleting(false);
                setCurrentWordIndex(prev => prev + 1);
                setTypingSpeed(500);
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [currentText, isDeleting, currentWordIndex, words, typingSpeed]);

    return (
        <span className="text-[var(--color-accent)] inline-flex items-center">
            {currentText}
            <span className="animate-pulse ml-1 text-[var(--color-accent)] font-light">|</span>
        </span>
    );
};

const InteractiveLogo = () => {
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const ref = useRef<HTMLDivElement>(null);
  
    useEffect(() => {
      const handleMouseMove = (e: MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
  
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 400;
  
        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist;
          const moveX = -(dx / dist) * 120 * force;
          const moveY = -(dy / dist) * 120 * force;
          setOffset({ x: moveX, y: moveY });
        } else {
          setOffset({ x: 0, y: 0 });
        }
      };
  
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
  
    return (
      <div
        ref={ref}
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          transition: 'transform 0.1s ease-out',
        }}
        className="relative z-0"
      >
          <div className="animate-float">
                  <img
                  src="https://i.ibb.co/4n88pYH1/jenta-branding-3d-glass-app-icon-4k-1-copy.png"
                  alt="3D Icon"
                  className="w-64 h-64 md:w-96 md:h-96 object-contain drop-shadow-2xl opacity-90 hover:opacity-100 transition-opacity"
                  />
          </div>
      </div>
    );
  };

const createNewCreatorProject = (projectCount: number): CreatorStudioProject => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  name: `Project ${projectCount + 1}`,
  productImages: [],
  styleImages: [], 
  generatedImage: null,
  history: [],
  options: {
    lightingStyle: LIGHTING_STYLES[0].value,
    cameraPerspective: CAMERA_PERSPECTIVES[0].value,
  },
  prompt: '',
  isPromptAutoGenerated: false,
  styleDescription: null,
  isAnalyzingStyle: false,
  isLoading: false,
  error: null,
  uploadingTarget: null,
  translatedPrompt: null,
  isTranslating: false,
  editPrompt: '',
  isEditing: false,
});

const createNewPhotoshootProject = (projectCount: number): PhotoshootDirectorProject => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  name: `Project ${projectCount + 1}`,
  productImages: [],
  selectedShotTypes: [],
  results: [],
  isGenerating: false,
  error: null,
  isUploading: false,
  customStylePrompt: '',
});

const createNewPromptStudioProject = (projectCount: number): PromptStudioProject => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  name: `Project ${projectCount + 1}`,
  images: [],
  instructions: '',
  generatedPrompt: null,
  history: [],
  isLoading: false,
  isUploading: false,
  error: null,
});

const createNewVoiceOverStudioProject = (projectCount: number): VoiceOverStudioProject => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  name: `Project ${projectCount + 1}`,
  text: '',
  styleInstructions: '',
  selectedVoice: VOICES[0].value,
  generatedAudio: null,
  isLoading: false,
  error: null,
  history: [],
  isPlaying: false,
  voiceGenderFilter: 'All',
  previewLoadingVoice: null,
  previewPlayingVoice: null,
});

const createNewBrandingStudioProject = (projectCount: number): BrandingStudioProject => ({
  id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
  name: `Project ${projectCount + 1}`,
  logos: [], 
  isUploading: false,
  error: null,
  results: [],
  colors: [],
  isAnalyzing: false,
  isGenerating: false,
  aspectRatio: '1:1',
});

const createNewCampaignProject = (projectCount: number): CampaignStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Project ${projectCount + 1}`,
    productImages: [],
    isUploading: false,
    isAnalyzing: false,
    isGenerating: false,
    error: null,
    results: [],
    productAnalysis: null,
    selectedMood: 'Original',
    customPrompt: '',
    mode: 'auto',
    // Updated to initialize 6 custom ideas
    customIdeas: ['', '', '', '', '', ''],
});

const createNewPlanProject = (projectCount: number): PlanStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Plan ${projectCount + 1}`,
    productImages: [],
    logos: [],
    prompt: '',
    targetMarket: 'Egypt',
    dialect: 'Egyptian Arabic',
    categoryAnalysis: null,
    isAnalyzingCategory: false,
    ideas: [],
    isGeneratingPlan: false,
    isUploading: false,
    error: null,
});

const createNewStoryboardProject = (projectCount: number): StoryboardStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Board ${projectCount + 1}`,
    subjectImages: [],
    customInstructions: '',
    aspectRatio: '16:9',
    scenes: [],
    gridImage: null,
    isGeneratingPlan: false,
    isGeneratingGrid: false,
    isUploading: false,
    error: null,
});

const createNewMarketingProject = (projectCount: number): MarketingStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Strategy ${projectCount + 1}`,
    brandType: 'new',
    brandName: '',
    specialty: '',
    brief: '',
    websiteLink: '',
    language: 'ar',
    result: null,
    isGenerating: false,
    error: null,
});

const createNewEditProject = (projectCount: number): EditStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Edit ${projectCount + 1}`,
    baseImages: [], 
    localTexts: {},
    committedTexts: {},
    globalLayers: [],
    adjustments: {
        sharpness: 100,
        lut: 'Original'
    },
    isUploading: false,
    error: null,
});

const createNewAdvancedVoiceProject = (projectCount: number): AdvancedVoiceStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `Studio PRO ${projectCount + 1}`,
    mode: 'studio',
    audiobookTitle: '',
    audiobookScenes: [],
    podcastTopic: '',
    podcastRoles: [],
    podcastScenes: [],
    transcriptAudio: null,
    transcriptText: '',
    isTranscribing: false,
    studioText: '',
    studioVoice: VOICES[0].value,
    studioAudio: null,
    isLoading: false,
    error: null,
});

const createNewSamVOProject = (projectCount: number): SamVOStudioProject => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    name: `VO Sam ${projectCount + 1}`,
    selectedDialect: 'اللهجة المصرية',
    selectedAge: 'Adult',
    selectedGender: 'Male',
    selectedVoiceId: null,
    settings: {
        tone: 'Balanced',
        speed: 'Medium',
        emotion: 'Moderate',
        depth: 'Medium',
        intensity: 'Medium',
        purpose: 'إعلان'
    },
    inputText: '',
    finalScript: '',
    isGeneratingScript: false,
    generatedAudio: null,
    isLoading: false,
    error: null,
    isPlaying: false,
    previewLoadingVoiceId: null,
    previewPlayingVoiceId: null,
});

function App() {
  const [view, setView] = useState<AppView>('creator_studio');
  const [theme, setTheme] = useState('dark');
  const contentRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  const [creatorProjects, setCreatorProjects] = useState<CreatorStudioProject[]>([createNewCreatorProject(0)]);
  const [activeCreatorIndex, setActiveCreatorIndex] = useState(0);

  const [photoshootProjects, setPhotoshootProjects] = useState<PhotoshootDirectorProject[]>([createNewPhotoshootProject(0)]);
  const [activePhotoshootIndex, setActivePhotoshootIndex] = useState(0);

  const [promptStudioProjects, setPromptStudioProjects] = useState<PromptStudioProject[]>([createNewPromptStudioProject(0)]);
  const [activePromptStudioIndex, setActivePromptStudioIndex] = useState(0);

  const [voiceOverProjects, setVoiceOverProjects] = useState<VoiceOverStudioProject[]>([createNewVoiceOverStudioProject(0)]);
  const [activeVoiceOverIndex, setActiveVoiceOverIndex] = useState(0);

  const [brandingProjects, setBrandingProjects] = useState<BrandingStudioProject[]>([createNewBrandingStudioProject(0)]);
  const [activeBrandingIndex, setActiveBrandingIndex] = useState(0);

  const [campaignProjects, setCampaignProjects] = useState<CampaignStudioProject[]>([createNewCampaignProject(0)]);
  const [activeCampaignIndex, setActiveCampaignIndex] = useState(0);

  const [planProjects, setPlanProjects] = useState<PlanStudioProject[]>([createNewPlanProject(0)]);
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  const [storyboardProjects, setStoryboardProjects] = useState<StoryboardStudioProject[]>([createNewStoryboardProject(0)]);
  const [activeStoryboardIndex, setActiveStoryboardIndex] = useState(0);

  const [marketingProjects, setMarketingProjects] = useState<MarketingStudioProject[]>([createNewMarketingProject(0)]);
  const [activeMarketingIndex, setActiveMarketingIndex] = useState(0);

  const [editProjects, setEditProjects] = useState<EditStudioProject[]>([createNewEditProject(0)]);
  const [activeEditIndex, setActiveEditIndex] = useState(0);

  const [advancedVoiceProjects, setAdvancedVoiceProjects] = useState<AdvancedVoiceStudioProject[]>([createNewAdvancedVoiceProject(0)]);
  const [activeAdvancedVoiceIndex, setActiveAdvancedVoiceIndex] = useState(0);

  const [samVOProjects, setSamVOProjects] = useState<SamVOStudioProject[]>([createNewSamVOProject(0)]);
  const [activeSamVOIndex, setActiveSamVOIndex] = useState(0);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);
  
  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollMobileNav = (direction: 'left' | 'right') => {
    if (mobileNavRef.current) {
        const scrollAmount = direction === 'left' ? -100 : 100;
        mobileNavRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const addTab = <T,>(
    projects: T[],
    setProjects: React.Dispatch<React.SetStateAction<T[]>>,
    setActiveIndex: React.Dispatch<React.SetStateAction<number>>,
    createFn: (count: number) => T
  ) => {
    setProjects(prev => {
        const newProjects = [...prev, createFn(prev.length)];
        setActiveIndex(newProjects.length - 1);
        return newProjects;
    });
  };

  const closeTab = <T,>(
    index: number,
    projects: T[],
    setProjects: React.Dispatch<React.SetStateAction<T[]>>,
    activeIndex: number,
    setActiveIndex: React.Dispatch<React.SetStateAction<number>>,
    createFn: (count: number) => T
  ) => {
     setProjects(prev => {
         const newProjects = prev.filter((_, i) => i !== index);
         if (newProjects.length === 0) {
             setActiveIndex(0);
             return [createFn(0)];
         }
         
         if (index === activeIndex) {
             setActiveIndex(curr => Math.max(0, curr - 1));
         } else if (index < activeIndex) {
             setActiveIndex(curr => Math.max(0, curr - 1));
         }
         return newProjects;
     });
  };

  const updateCreatorProject = useCallback((action: React.SetStateAction<CreatorStudioProject>) => {
    setCreatorProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeCreatorIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeCreatorIndex] = updated;
        return newProjects;
    });
  }, [activeCreatorIndex]);

  const updatePhotoshootProject = useCallback((action: React.SetStateAction<PhotoshootDirectorProject>) => {
    setPhotoshootProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activePhotoshootIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activePhotoshootIndex] = updated;
        return newProjects;
    });
  }, [activePhotoshootIndex]);

  const updatePromptStudioProject = useCallback((action: React.SetStateAction<PromptStudioProject>) => {
    setPromptStudioProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activePromptStudioIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activePromptStudioIndex] = updated;
        return newProjects;
    });
  }, [activePromptStudioIndex]);

  const updateVoiceOverProject = useCallback((action: React.SetStateAction<VoiceOverStudioProject>) => {
    setVoiceOverProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeVoiceOverIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeVoiceOverIndex] = updated;
        return newProjects;
    });
  }, [activeVoiceOverIndex]);

  const updateBrandingProject = useCallback((action: React.SetStateAction<BrandingStudioProject>) => {
    setBrandingProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeBrandingIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeBrandingIndex] = updated;
        return newProjects;
    });
  }, [activeBrandingIndex]);

  const updateCampaignProject = useCallback((action: React.SetStateAction<CampaignStudioProject>) => {
    setCampaignProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeCampaignIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeCampaignIndex] = updated;
        return newProjects;
    });
  }, [activeCampaignIndex]);

  const updatePlanProject = useCallback((action: React.SetStateAction<PlanStudioProject>) => {
    setPlanProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activePlanIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activePlanIndex] = updated;
        return newProjects;
    });
  }, [activePlanIndex]);

  const updateStoryboardProject = useCallback((action: React.SetStateAction<StoryboardStudioProject>) => {
    setStoryboardProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeStoryboardIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeStoryboardIndex] = updated;
        return newProjects;
    });
  }, [activeStoryboardIndex]);

  const updateMarketingProject = useCallback((action: React.SetStateAction<MarketingStudioProject>) => {
    setMarketingProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeMarketingIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeMarketingIndex] = updated;
        return newProjects;
    });
  }, [activeMarketingIndex]);

  const updateEditProject = useCallback((action: React.SetStateAction<EditStudioProject>) => {
    setEditProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeEditIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeEditIndex] = updated;
        return newProjects;
    });
  }, [activeEditIndex]);

  const updateAdvancedVoiceProject = useCallback((action: React.SetStateAction<AdvancedVoiceStudioProject>) => {
    setAdvancedVoiceProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeAdvancedVoiceIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeAdvancedVoiceIndex] = updated;
        return newProjects;
    });
  }, [activeAdvancedVoiceIndex]);

  const updateSamVOProject = useCallback((action: React.SetStateAction<SamVOStudioProject>) => {
    setSamVOProjects(prev => {
        const newProjects = [...prev];
        const current = newProjects[activeSamVOIndex];
        const updated = action instanceof Function ? action(current) : action;
        newProjects[activeSamVOIndex] = updated;
        return newProjects;
    });
  }, [activeSamVOIndex]);


  const renderContent = () => {
    switch (view) {
        case 'creator_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={creatorProjects}
                        activeProjectIndex={activeCreatorIndex}
                        onSelectTab={setActiveCreatorIndex}
                        onAddTab={() => addTab(creatorProjects, setCreatorProjects, setActiveCreatorIndex, createNewCreatorProject)}
                        onCloseTab={(idx) => closeTab(idx, creatorProjects, setCreatorProjects, activeCreatorIndex, setActiveCreatorIndex, createNewCreatorProject)}
                    />
                    <CreatorStudio 
                        project={creatorProjects[activeCreatorIndex]}
                        setProject={updateCreatorProject}
                    />
                </div>
            );
        case 'photoshoot_director':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                     <TabBar
                        projects={photoshootProjects}
                        activeProjectIndex={activePhotoshootIndex}
                        onSelectTab={setActivePhotoshootIndex}
                        onAddTab={() => addTab(photoshootProjects, setPhotoshootProjects, setActivePhotoshootIndex, createNewPhotoshootProject)}
                        onCloseTab={(idx) => closeTab(idx, photoshootProjects, setPhotoshootProjects, activePhotoshootIndex, setActivePhotoshootIndex, createNewPhotoshootProject)}
                    />
                    <PhotoshootDirector 
                        project={photoshootProjects[activePhotoshootIndex]}
                        setProject={updatePhotoshootProject}
                    />
                </div>
            );
        case 'prompt_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={promptStudioProjects}
                        activeProjectIndex={activePromptStudioIndex}
                        onSelectTab={setActivePromptStudioIndex}
                        onAddTab={() => addTab(promptStudioProjects, setPromptStudioProjects, setActivePromptStudioIndex, createNewPromptStudioProject)}
                        onCloseTab={(idx) => closeTab(idx, promptStudioProjects, setPromptStudioProjects, activePromptStudioIndex, setActivePromptStudioIndex, createNewPromptStudioProject)}
                    />
                    <PromptStudio
                        project={promptStudioProjects[activePromptStudioIndex]}
                        setProject={updatePromptStudioProject}
                    />
                </div>
            );
        case 'voice_over_studio':
             return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={voiceOverProjects}
                        activeProjectIndex={activeVoiceOverIndex}
                        onSelectTab={setActiveVoiceOverIndex}
                        onAddTab={() => addTab(voiceOverProjects, setVoiceOverProjects, setActiveVoiceOverIndex, createNewVoiceOverStudioProject)}
                        onCloseTab={(idx) => closeTab(idx, voiceOverProjects, setVoiceOverProjects, activeVoiceOverIndex, setActiveVoiceOverIndex, createNewVoiceOverStudioProject)}
                    />
                    <VoiceOverStudio
                        project={voiceOverProjects[activeVoiceOverIndex]}
                        setProject={updateVoiceOverProject}
                    />
                </div>
            );
        case 'campaign_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={campaignProjects}
                        activeProjectIndex={activeCampaignIndex}
                        onSelectTab={setActiveCampaignIndex}
                        onAddTab={() => addTab(campaignProjects, setCampaignProjects, setActiveCampaignIndex, createNewCampaignProject)}
                        onCloseTab={(idx) => closeTab(idx, campaignProjects, setCampaignProjects, activeCampaignIndex, setActiveCampaignIndex, createNewCampaignProject)}
                    />
                    <CampaignStudio
                        project={campaignProjects[activeCampaignIndex]}
                        setProject={updateCampaignProject}
                    />
                </div>
            );
        case 'plan_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={planProjects}
                        activeProjectIndex={activePlanIndex}
                        onSelectTab={setActivePlanIndex}
                        onAddTab={() => addTab(planProjects, setPlanProjects, setActivePlanIndex, createNewPlanProject)}
                        onCloseTab={(idx) => closeTab(idx, planProjects, setPlanProjects, activePlanIndex, setActivePlanIndex, createNewPlanProject)}
                    />
                    <PlanStudio
                        project={planProjects[activePlanIndex]}
                        setProject={updatePlanProject}
                    />
                </div>
            );
        case 'storyboard_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={storyboardProjects}
                        activeProjectIndex={activeStoryboardIndex}
                        onSelectTab={setActiveStoryboardIndex}
                        onAddTab={() => addTab(storyboardProjects, setStoryboardProjects, setActiveStoryboardIndex, createNewStoryboardProject)}
                        onCloseTab={(idx) => closeTab(idx, storyboardProjects, setStoryboardProjects, activeStoryboardIndex, setActiveStoryboardIndex, createNewStoryboardProject)}
                    />
                    <StoryboardStudio
                        project={storyboardProjects[activeStoryboardIndex]}
                        setProject={updateStoryboardProject}
                    />
                </div>
            );
        case 'marketing_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={marketingProjects}
                        activeProjectIndex={activeMarketingIndex}
                        onSelectTab={setActiveMarketingIndex}
                        onAddTab={() => addTab(marketingProjects, setMarketingProjects, setActiveMarketingIndex, createNewMarketingProject)}
                        onCloseTab={(idx) => closeTab(idx, marketingProjects, setMarketingProjects, activeMarketingIndex, setActiveMarketingIndex, createNewMarketingProject)}
                    />
                    <MarketingStudio
                        project={marketingProjects[activeMarketingIndex]}
                        setProject={updateMarketingProject}
                    />
                </div>
            );
        case 'edit_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={editProjects}
                        activeProjectIndex={activeEditIndex}
                        onSelectTab={setActiveEditIndex}
                        onAddTab={() => addTab(editProjects, setEditProjects, setActiveEditIndex, createNewEditProject)}
                        onCloseTab={(idx) => closeTab(idx, editProjects, setEditProjects, activeEditIndex, setActiveEditIndex, createNewEditProject)}
                    />
                    <EditStudio
                        project={editProjects[activeEditIndex]}
                        setProject={updateEditProject}
                    />
                </div>
            );
        case 'video_studio':
            return (
                <VideoStudio />
            );
        case 'advanced_voice_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={advancedVoiceProjects}
                        activeProjectIndex={activeAdvancedVoiceIndex}
                        onSelectTab={setActiveAdvancedVoiceIndex}
                        onAddTab={() => addTab(advancedVoiceProjects, setAdvancedVoiceProjects, setActiveAdvancedVoiceIndex, createNewAdvancedVoiceProject)}
                        onCloseTab={(idx) => closeTab(idx, advancedVoiceProjects, setAdvancedVoiceProjects, activeAdvancedVoiceIndex, setActiveAdvancedVoiceIndex, createNewAdvancedVoiceProject)}
                    />
                    <AdvancedVoiceStudio
                        project={advancedVoiceProjects[activeAdvancedVoiceIndex]}
                        setProject={updateAdvancedVoiceProject}
                    />
                </div>
            );
        case 'sam_vo_studio':
            return (
                <div className="flex flex-col w-full gap-4 animate-in fade-in duration-500">
                    <TabBar
                        projects={samVOProjects}
                        activeProjectIndex={activeSamVOIndex}
                        onSelectTab={setActiveSamVOIndex}
                        onAddTab={() => addTab(samVOProjects, setSamVOProjects, setActiveSamVOIndex, createNewSamVOProject)}
                        onCloseTab={(idx) => closeTab(idx, samVOProjects, setSamVOProjects, activeSamVOIndex, setActiveSamVOIndex, createNewSamVOProject)}
                    />
                    <SamVOStudio
                        project={samVOProjects[activeSamVOIndex]}
                        setProject={updateSamVOProject}
                    />
                </div>
            );
        default:
            return null;
    }
  }

  const NavItem = ({ label, targetView, isMobile }: { label: string, targetView: AppView, isMobile?: boolean }) => (
      <button 
        onClick={() => { setView(targetView); scrollToContent(); }}
        className={`${isMobile ? 'flex-shrink-0 px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'} font-medium transition-colors border-b-2 ${view === targetView ? 'text-[var(--color-accent)] border-[var(--color-accent)]' : 'text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text-base)]'}`}
      >
          {label}
      </button>
  );

  return (
    <div className="min-h-screen w-full flex flex-col items-center relative font-tajawal bg-[var(--color-background-base)]">
      <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-[rgba(var(--color-background-base-rgb),0.8)] border-b border-[rgba(var(--color-text-base-rgb),0.1)]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-center lg:justify-between">
            <div className="flex items-center gap-3 cursor-pointer overflow-hidden" onClick={() => window.scrollTo(0,0)}>
                <img src={LOGO_IMAGE_URL} alt="Sam's Design Tool Logo" className="h-10 w-auto transition-all flex-shrink-0"/>
                <span className="text-lg sm:text-xl font-bold text-[var(--color-accent)] tracking-tight whitespace-nowrap">Sam's Design Tool</span>
            </div>
            <div className="hidden lg:flex items-center gap-1 overflow-x-auto">
                <NavItem label="Creator Studio" targetView="creator_studio" />
                <NavItem label="Storyboard" targetView="storyboard_studio" />
                <NavItem label="Marketing" targetView="marketing_studio" />
                <NavItem label="Photoshoot" targetView="photoshoot_director" />
                <NavItem label="Edit (PRO)" targetView="edit_studio" />
                <NavItem label="Plan (NEW)" targetView="plan_studio" />
                <NavItem label="Campaign" targetView="campaign_studio" />
                <NavItem label="Video Studio" targetView="video_studio" />
                <NavItem label="Music & Voice (PRO)" targetView="advanced_voice_studio" />
                <NavItem label="Prompt" targetView="prompt_studio" />
                <NavItem label="Voice Over" targetView="voice_over_studio" />
                <NavItem label="ستوديو VO SAM" targetView="sam_vo_studio" />
            </div>
        </div>
      </nav>

      <section className="w-full max-w-7xl mx-auto px-4 pt-8 md:pt-12 pb-12 flex flex-col justify-center min-h-[60vh] relative">
           <div className="max-w-4xl relative z-10">
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[0.9] text-[var(--color-text-base)]">
                 EASY & FAST<br/>
                 WAY TO<br/>
                 <Typewriter />
              </h1>
              <div className="mt-8 pl-4 border-l-4 border-[var(--color-accent)]">
                  <p className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-xl leading-relaxed">
                    Transform your imagination into the perfect design photo with the power of Ai.
                  </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                 <button 
                    onClick={scrollToContent}
                    className="bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 flex items-center shadow-lg shadow-[var(--color-accent)]/20"
                 >
                    START CREATING <ArrowRightIcon />
                 </button>
              </div>
           </div>
           <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 pr-12 pointer-events-none">
                <div className="pointer-events-auto">
                    <InteractiveLogo />
                </div>
           </div>
      </section>
      
      <div className="lg:hidden sticky top-16 z-40 w-full bg-[rgba(var(--color-background-base-rgb),0.95)] backdrop-blur-sm border-b border-[rgba(var(--color-text-base-rgb),0.1)] flex items-center justify-center gap-1 px-2 py-2">
           <button 
                onClick={() => scrollMobileNav('left')}
                className="p-1.5 rounded-full bg-[rgba(var(--color-text-base-rgb),0.05)] hover:bg-[rgba(var(--color-text-base-rgb),0.1)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-base)] transition-colors shadow-sm"
             >
                <ChevronLeftIcon />
            </button>
            <div 
                ref={mobileNavRef}
                className="flex items-center gap-1 overflow-x-auto suggestions-scrollbar scroll-smooth mask-linear-fade flex-1"
            >
                <NavItem label="Creator" targetView="creator_studio" isMobile />
                <NavItem label="Storyboard" targetView="storyboard_studio" isMobile />
                <NavItem label="Marketing" targetView="marketing_studio" isMobile />
                <NavItem label="Photoshoot" targetView="photoshoot_director" isMobile />
                <NavItem label="Edit" targetView="edit_studio" isMobile />
                <NavItem label="Plan" targetView="plan_studio" isMobile />
                <NavItem label="Campaign" targetView="campaign_studio" isMobile />
                <NavItem label="Video" targetView="video_studio" isMobile />
                <NavItem label="Music Pro" targetView="advanced_voice_studio" isMobile />
                <NavItem label="Prompt" targetView="prompt_studio" isMobile />
                <NavItem label="Voice" targetView="voice_over_studio" isMobile />
                <NavItem label="VO SAM" targetView="sam_vo_studio" isMobile />
            </div>
            <button 
                onClick={() => scrollMobileNav('right')}
                className="p-1.5 rounded-full bg-[rgba(var(--color-text-base-rgb),0.05)] hover:bg-[rgba(var(--color-text-base-rgb),0.1)] text-[var(--color-text-secondary)] hover:text(--color-text-base)] transition-colors shadow-sm"
             >
                <ChevronRightIcon />
            </button>
      </div>

      <div ref={contentRef} className="w-full max-w-7xl flex-grow pt-8 pb-20 px-2 sm:px-4 z-10">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
