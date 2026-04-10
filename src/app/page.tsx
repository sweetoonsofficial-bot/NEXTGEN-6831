// src/app/page.tsx
'use client';

import React, { useState } from 'react';
import { 
  Cloud, LayoutTemplate, Shapes, Music, Type, MessageSquare, 
  Sparkles, Layers, Sliders, Undo2, Redo2, MousePointer2, 
  Hand, Download, Settings, Play, Pause, Plus, MoreHorizontal, User,
  Video, Mic, Wand2, Scissors
} from 'lucide-react';
import { useEditorStore } from '../store/useEditorStore';
import { clsx } from 'clsx';
import { DynamicAssetPanel } from '../features/sidebar/DynamicAssetPanel';
import { Canvas } from '../features/canvas/Canvas';
import { Timeline } from '../features/timeline/Timeline';
import { Inspector } from '../features/inspector/Inspector';
import { AICopilot } from '../features/ai-copilot/AICopilot';
import { ExportModal } from '../features/export/ExportModal';

import { useStore } from 'zustand';

export default function NextGenEditor() {
  const { isPlaying, togglePlayback, playheadTime } = useEditorStore();
  const undo = useStore(useEditorStore.temporal, (state) => state.undo);
  const redo = useStore(useEditorStore.temporal, (state) => state.redo);
  const pastStates = useStore(useEditorStore.temporal, (state) => state.pastStates);
  const futureStates = useStore(useEditorStore.temporal, (state) => state.futureStates);
  
  const [activeTab, setActiveTab] = useState('media');
  const [rightTab, setRightTab] = useState('basic');
  const [showExportModal, setShowExportModal] = useState(false);

  const canUndo = pastStates.length > 0;
  const canRedo = futureStates.length > 0;

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        if (canRedo) redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  return (
    <div className="h-screen w-screen bg-[#0E0E0E] text-gray-300 font-sans overflow-hidden flex flex-col selection:bg-blue-500/30">
      
      {/* 1. TOP NAVBAR */}
      <header className="h-14 bg-[#141414] border-b border-[#2A2A2A] flex items-center justify-between px-4 z-50">
        {/* Left: User / Project */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
            U
          </div>
          <span className="font-semibold text-sm text-gray-200">NextGen_Project_v1</span>
        </div>

        {/* Center: Tools (CapCut Style) */}
        <div className="flex items-center gap-4 text-gray-400">
          <MousePointer2 className="w-4 h-4 hover:text-white cursor-pointer" />
          <Hand className="w-4 h-4 hover:text-white cursor-pointer" />
          <div className="w-[1px] h-4 bg-[#333]" />
          <span className="text-xs font-mono">100% </span>
          <div className="w-[1px] h-4 bg-[#333]" />
          <button 
            onClick={() => canUndo && undo()} 
            disabled={!canUndo}
            className={`transition-colors ${canUndo ? 'hover:text-white cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => canRedo && redo()} 
            disabled={!canRedo}
            className={`transition-colors ${canRedo ? 'hover:text-white cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Export */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-2 bg-[#2E6BFF] hover:bg-[#1E5BFF] text-white px-5 py-1.5 rounded-md text-sm font-medium transition-colors"
          >
            Export
          </button>
          <Settings className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
        </div>
      </header>

      {/* MAIN MIDDLE SECTION */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* 2. EXTREME LEFT ICON BAR (CapCut Style) */}
        <aside className="w-[72px] bg-[#141414] border-r border-[#2A2A2A] flex flex-col items-center py-4 gap-4 overflow-y-auto scrollbar-hide z-40">
          <SidebarIcon icon={<Cloud />} label="Media" id="media" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<LayoutTemplate />} label="Templates" id="templates" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Shapes />} label="Elements" id="elements" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Music />} label="Audio" id="audio" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Type />} label="Text" id="text" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<MessageSquare />} label="Captions" id="captions" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Sparkles />} label="Effects" id="effects" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Layers />} label="Transitions" id="transitions" active={activeTab} set={setActiveTab} />
          <SidebarIcon icon={<Sliders />} label="Filters" id="filters" active={activeTab} set={setActiveTab} />
          
          {/* NextGen Exclusive Feature Tab */}
          <div className="mt-auto pt-4 border-t border-[#2A2A2A] w-full flex flex-col items-center">
             <SidebarIcon icon={<Wand2 className="text-purple-400" />} label="AI Agent" id="ai" active={activeTab} set={setActiveTab} />
          </div>
        </aside>

        {/* 3. SECONDARY LEFT PANEL (Media Pool) */}
        {activeTab === 'ai' ? (
          <section className="w-[300px] bg-[#1A1A1A] border-r border-[#2A2A2A] flex flex-col z-30 h-full">
            <AICopilot />
          </section>
        ) : (
          <DynamicAssetPanel activeTab={activeTab} />
        )}

        {/* 4. CENTER CANVAS (WebGPU Viewport) */}
        <main className="flex-1 flex flex-col bg-[#0A0A0A] relative">
          {/* Ratio Selector Top Left */}
          <div className="absolute top-4 left-4 z-10 bg-[#1A1A1A] px-3 py-1 rounded text-xs border border-[#2A2A2A] shadow-lg cursor-pointer hover:bg-[#222]">
            16:9
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <Canvas />
          </div>

          {/* Player Controls */}
          <div className="h-12 flex items-center justify-center gap-6 text-gray-400">
            <span className="text-xs font-mono w-24 text-right">00:00:00</span>
            <button onClick={togglePlayback} className="w-8 h-8 rounded-full hover:bg-[#222] flex items-center justify-center text-white">
               {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <span className="text-xs font-mono w-24 text-left">00:15:30</span>
          </div>
        </main>

        {/* 5. RIGHT INSPECTOR PANEL */}
        <aside className="w-[320px] bg-[#141414] border-l border-[#2A2A2A] flex flex-col">
           {/* Mini Tabs Top Right */}
           <div className="flex border-b border-[#2A2A2A] text-xs">
              <InspectorTab label="Basic" id="basic" active={rightTab} set={setRightTab} />
              <InspectorTab label="Smart Tools" id="smart" active={rightTab} set={setRightTab} />
              <InspectorTab label="Audio" id="audio" active={rightTab} set={setRightTab} />
           </div>

           <div className="flex-1 overflow-hidden flex flex-col">
              <Inspector />
           </div>
        </aside>

      </div>

      {/* 6. BOTTOM TIMELINE */}
      <div className="h-[300px] bg-[#1A1A1A] border-t border-[#2A2A2A] flex flex-col">
        <Timeline />
      </div>

      {/* Export Modal */}
      {showExportModal && <ExportModal onClose={() => setShowExportModal(false)} />}
    </div>
  );
}

// Sub-components for cleaner code
function SidebarIcon({ icon, label, id, active, set }: any) {
  const isActive = active === id;
  return (
    <div 
      onClick={() => set(id)}
      className={clsx(
        "flex flex-col items-center gap-1.5 cursor-pointer w-full py-2 transition-colors",
        isActive ? "text-white" : "text-gray-500 hover:text-gray-300"
      )}
    >
      <div className={clsx("p-1.5 rounded-lg", isActive && "bg-[#2A2A2A]")}>
        {React.cloneElement(icon, { className: "w-5 h-5" })}
      </div>
      <span className="text-[9px] font-medium tracking-wide">{label}</span>
    </div>
  );
}

function InspectorTab({ label, id, active, set }: any) {
  const isActive = active === id;
  return (
    <button
      onClick={() => set(id)}
      className={clsx(
        "flex-1 py-2 text-center font-medium transition-colors border-b-2",
        isActive ? "text-white border-[#2E6BFF]" : "text-gray-500 border-transparent hover:text-gray-300"
      )}
    >
      {label}
    </button>
  );
}
