import React from 'react';
import { MousePointer2, Scissors, Type, Hand, Undo, Redo } from 'lucide-react';
import { useEditorStore, Tool } from '../../store/useEditorStore';

export function Toolbar() {
  const { activeTool, setActiveTool } = useEditorStore();
  
  // Zundo temporal state for undo/redo
  const undo = useEditorStore.temporal.getState().undo;
  const redo = useEditorStore.temporal.getState().redo;

  const tools: { id: Tool; icon: React.ElementType; label: string }[] = [
    { id: 'select', icon: MousePointer2, label: 'Select (V)' },
    { id: 'blade', icon: Scissors, label: 'Blade (C)' },
    { id: 'text', icon: Type, label: 'Text (T)' },
    { id: 'hand', icon: Hand, label: 'Hand (H)' },
  ];

  return (
    <div className="w-12 bg-[#111] border-r border-[#222] flex flex-col items-center py-4 gap-4 z-20">
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            title={tool.label}
            className={`p-2 rounded-lg transition-colors ${
              isActive 
                ? 'bg-indigo-600 text-white' 
                : 'text-gray-400 hover:bg-[#222] hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
          </button>
        );
      })}
      
      <div className="w-6 h-px bg-[#333] my-2" />
      
      <button 
        onClick={() => undo()}
        className="p-2 rounded-lg text-gray-400 hover:bg-[#222] hover:text-white transition-colors" 
        title="Undo (Ctrl+Z)"
      >
        <Undo className="w-5 h-5" />
      </button>
      <button 
        onClick={() => redo()}
        className="p-2 rounded-lg text-gray-400 hover:bg-[#222] hover:text-white transition-colors" 
        title="Redo (Ctrl+Shift+Z)"
      >
        <Redo className="w-5 h-5" />
      </button>
    </div>
  );
}
