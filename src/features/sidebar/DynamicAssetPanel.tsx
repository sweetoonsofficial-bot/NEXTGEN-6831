// src/features/sidebar/DynamicAssetPanel.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Search, Play, Pause, Plus, Cloud, Sparkles, Loader2 } from 'lucide-react';
import { stockVideos, templates, elements, textPresets, filters, transitions, effects, audioTracks, soundEffects, Asset } from '../../data/assetLibrary';

interface DynamicAssetPanelProps {
  activeTab: string;
}

export function DynamicAssetPanel({ activeTab }: DynamicAssetPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Trending');
  const [audioSubTab, setAudioSubTab] = useState<'music' | 'sfx'>('music');
  const [elementSubTab, setElementSubTab] = useState<'Static' | 'Animated' | 'AI Generate'>('Animated');
  const [effectSubTab, setEffectSubTab] = useState<'Video' | 'Body'>('Video');
  const [textSubTab, setTextSubTab] = useState<'Titles' | 'Effects' | 'Basic' | 'Captions' | 'Social'>('Titles');
  const [filterSubTab, setFilterSubTab] = useState<'Cinematic' | 'Retro' | 'Night' | 'Nature' | 'Portrait'>('Cinematic');
  const [transitionSubTab, setTransitionSubTab] = useState<'Basic' | 'Camera' | 'Effects' | 'Slide'>('Basic');
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAssets, setGeneratedAssets] = useState<Asset[]>([]);
  
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = (asset: Asset) => {
    if (!asset.url) return;

    if (playingId === asset.id) {
      audioRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const newAudio = new Audio(asset.url);
      newAudio.play().catch(e => console.error("Audio play failed", e));
      newAudio.onended = () => setPlayingId(null);
      audioRef.current = newAudio;
      setPlayingId(asset.id);
    }
  };

  const categories = ['Trending', 'Vlog', 'Cinematic', 'Funny', 'Gaming', 'Nature', 'Retro'];

  const getAssetsForTab = (): Asset[] => {
    switch (activeTab) {
      case 'media': return stockVideos;
      case 'templates': return templates;
      case 'elements': 
        if (elementSubTab === 'AI Generate') return generatedAssets;
        return elements.filter(e => e.category === elementSubTab);
      case 'text': return textPresets.filter(e => e.category === textSubTab);
      case 'filters': return filters.filter(e => e.category === filterSubTab);
      case 'transitions': return transitions.filter(e => e.category === transitionSubTab);
      case 'effects': return effects.filter(e => e.category === effectSubTab);
      case 'audio': return audioSubTab === 'music' ? audioTracks : soundEffects;
      default: return stockVideos;
    }
  };

  const assets = getAssetsForTab();
  const isElements = activeTab === 'elements';
  const isAudio = activeTab === 'audio';
  const isEffects = activeTab === 'effects';
  const isText = activeTab === 'text';
  const isFilters = activeTab === 'filters';
  const isTransitions = activeTab === 'transitions';

  const handleGenerateAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    // Simulate AI Generation
    setTimeout(() => {
      const newAsset: Asset = {
        id: `gen_${Date.now()}`,
        name: aiPrompt,
        thumbnail: '✨', // Placeholder for generated sticker
        category: 'AI Generate'
      };
      setGeneratedAssets([newAsset, ...generatedAssets]);
      setIsGenerating(false);
      setAiPrompt('');
    }, 2000);
  };

  return (
    <section className="w-[300px] bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col z-30 h-full">
      {/* Local Upload Header (Only for Media) */}
      {activeTab === 'media' && (
        <div className="p-4 border-b border-[#2A2A2A] shrink-0">
          <button className="w-full bg-[#2E6BFF]/10 hover:bg-[#2E6BFF]/20 text-[#4D88FF] border border-[#2E6BFF]/30 rounded-md py-2 flex items-center justify-center gap-2 font-medium text-sm transition">
            <Cloud className="w-4 h-4" /> Local Upload (OPFS)
          </button>
          <div className="flex justify-between mt-3 text-xs text-gray-400">
            <button className="flex-1 py-1 text-white border-b-2 border-gray-500 text-center">Local</button>
            <button className="flex-1 py-1 hover:text-white border-b-2 border-transparent hover:border-gray-500 text-center">Cloud</button>
          </div>
        </div>
      )}

      {/* Sticky Search Bar */}
      <div className="p-3 bg-[#141414] border-b border-[#2A2A2A] sticky top-0 z-10 shrink-0">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#222] text-sm text-gray-200 rounded-md pl-9 pr-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#2E6BFF] border border-[#333] placeholder-gray-600"
          />
        </div>
      </div>

      {/* Category Pills */}
      {!isAudio && !isElements && !isEffects && !isText && !isFilters && !isTransitions && (
        <div className="flex gap-2 p-3 overflow-x-auto scrollbar-hide border-b border-[#2A2A2A] shrink-0">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-[#2E6BFF] text-white' 
                  : 'bg-[#222] text-gray-400 hover:bg-[#333] hover:text-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Elements Sub-tabs */}
      {isElements && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0">
          {['Static', 'Animated', 'AI Generate'].map(tab => (
            <button 
              key={tab}
              onClick={() => setElementSubTab(tab as any)}
              className={`text-xs font-medium pb-1 border-b-2 transition-colors ${elementSubTab === tab ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab === 'AI Generate' ? <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Generate</span> : tab}
            </button>
          ))}
        </div>
      )}

      {/* Effects Sub-tabs */}
      {isEffects && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0 overflow-x-auto scrollbar-hide">
          {['Video', 'Body'].map(tab => (
            <button 
              key={tab}
              onClick={() => setEffectSubTab(tab as any)}
              className={`whitespace-nowrap text-xs font-medium pb-1 border-b-2 transition-colors ${effectSubTab === tab ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab} Effects
            </button>
          ))}
        </div>
      )}

      {/* Text Sub-tabs */}
      {isText && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0 overflow-x-auto scrollbar-hide">
          {['Titles', 'Effects', 'Basic', 'Captions', 'Social'].map(tab => (
            <button 
              key={tab}
              onClick={() => setTextSubTab(tab as any)}
              className={`whitespace-nowrap text-xs font-medium pb-1 border-b-2 transition-colors ${textSubTab === tab ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Filters Sub-tabs */}
      {isFilters && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0 overflow-x-auto scrollbar-hide">
          {['Cinematic', 'Retro', 'Night', 'Nature', 'Portrait'].map(tab => (
            <button 
              key={tab}
              onClick={() => setFilterSubTab(tab as any)}
              className={`whitespace-nowrap text-xs font-medium pb-1 border-b-2 transition-colors ${filterSubTab === tab ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Transitions Sub-tabs */}
      {isTransitions && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0 overflow-x-auto scrollbar-hide">
          {['Basic', 'Camera', 'Effects', 'Slide'].map(tab => (
            <button 
              key={tab}
              onClick={() => setTransitionSubTab(tab as any)}
              className={`whitespace-nowrap text-xs font-medium pb-1 border-b-2 transition-colors ${transitionSubTab === tab ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* Audio Sub-tabs */}
      {isAudio && (
        <div className="flex px-4 py-2 gap-4 border-b border-[#2A2A2A] shrink-0">
          <button 
            onClick={() => setAudioSubTab('music')}
            className={`text-xs font-medium pb-1 border-b-2 transition-colors ${audioSubTab === 'music' ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
          >
            Music
          </button>
          <button 
            onClick={() => setAudioSubTab('sfx')}
            className={`text-xs font-medium pb-1 border-b-2 transition-colors ${audioSubTab === 'sfx' ? 'border-[#2E6BFF] text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
          >
            Sound Effects
          </button>
        </div>
      )}

      {/* Asset Grid or List */}
      <div className="flex-1 p-3 overflow-y-auto">
        {isElements && elementSubTab === 'AI Generate' && (
          <div className="mb-4 p-3 bg-[#222] rounded-lg border border-[#333]">
            <p className="text-xs text-gray-300 mb-2">Describe the sticker you want to create:</p>
            <form onSubmit={handleGenerateAI} className="flex flex-col gap-2">
              <input 
                type="text" 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., A cute neon cat drinking coffee..."
                className="w-full bg-[#1A1A1A] border border-[#333] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#2E6BFF]"
              />
              <button 
                type="submit" 
                disabled={isGenerating || !aiPrompt.trim()}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded py-2 text-xs font-medium flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {isGenerating ? 'Generating...' : 'Generate Sticker'}
              </button>
            </form>
          </div>
        )}

        {isAudio ? (
          <div className="flex flex-col gap-1">
            {assets.map((asset) => (
              <div key={asset.id} className="flex items-center gap-3 p-2 hover:bg-[#222] rounded-md group cursor-pointer transition-colors border border-transparent hover:border-[#333]">
                <div 
                  className="w-10 h-10 bg-[#1A1A1A] rounded flex items-center justify-center text-lg relative overflow-hidden shrink-0"
                  onClick={() => togglePlay(asset)}
                >
                  {asset.thumbnail.startsWith('http') ? (
                    <img src={asset.thumbnail} className={`w-full h-full object-cover transition-opacity ${playingId === asset.id ? 'opacity-30' : 'opacity-50 group-hover:opacity-30'}`} />
                  ) : (
                    <span>{asset.thumbnail}</span>
                  )}
                  {playingId === asset.id ? (
                    <Pause className="w-4 h-4 text-white absolute drop-shadow-md" />
                  ) : (
                    <Play className="w-4 h-4 text-white absolute opacity-0 group-hover:opacity-100 drop-shadow-md transition-opacity" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium truncate ${playingId === asset.id ? 'text-[#2E6BFF]' : 'text-gray-200'}`}>{asset.name}</p>
                  <p className="text-[10px] text-gray-500 truncate">{asset.author || asset.category}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-gray-500">{asset.duration}</span>
                  <button 
                    className="w-6 h-6 bg-[#2A2A2A] hover:bg-[#2E6BFF] text-white rounded flex items-center justify-center transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`grid gap-2 ${isElements ? 'grid-cols-4' : 'grid-cols-2'}`}>
            {assets.map((asset) => (
              <div 
                key={asset.id} 
                className={`relative group cursor-pointer overflow-hidden rounded-md border border-[#333] hover:border-[#4D88FF] transition-all bg-[#222] ${
                  isElements ? 'aspect-square flex items-center justify-center text-3xl' : 'aspect-video'
                }`}
              >
                {isElements ? (
                  asset.thumbnail.startsWith('http') ? (
                    <img src={asset.thumbnail} alt={asset.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{asset.thumbnail}</span>
                  )
                ) : (
                  asset.thumbnail.startsWith('http') ? (
                    <img src={asset.thumbnail} alt={asset.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  ) : (
                    <div className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity" style={{ background: asset.thumbnail }} />
                  )
                )}
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {!isElements && <Play className="w-6 h-6 text-white drop-shadow-md" />}
                </div>

                {/* Duration Badge */}
                {asset.duration && (
                  <span className="absolute bottom-1 right-1 bg-black/80 px-1 rounded text-[9px] font-mono text-gray-300">
                    {asset.duration}
                  </span>
                )}

                {/* Add Button */}
                <button className="absolute top-1 right-1 w-5 h-5 bg-[#2E6BFF] text-white rounded opacity-0 group-hover:opacity-100 flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-all">
                  <Plus className="w-3 h-3" />
                </button>

                {/* Name Gradient Overlay */}
                {!isElements && (
                  <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                    <p className="text-[10px] text-gray-200 truncate font-medium">{asset.name}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
