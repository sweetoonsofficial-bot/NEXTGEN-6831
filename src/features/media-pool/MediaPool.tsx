import React, { useState } from 'react';
import { Film, Music, Image as ImageIcon, UploadCloud, Type, Sparkles } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { ingestMediaToOPFS } from '../../core/opfs/storage';

export function MediaPool() {
  const [isDragging, setIsDragging] = useState(false);
  const [mediaItems, setMediaItems] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'media' | 'text' | 'effects'>('media');
  const addClip = useEditorStore((state) => state.addClip);

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files) as File[];
    for (const file of files) {
      try {
        const ingested = await ingestMediaToOPFS(file);
        setMediaItems((prev) => [...prev, ingested]);
        
        const isVideo = ingested.type.includes('video');
        const isAudio = ingested.type.includes('audio');
        
        // Auto-add to timeline for demo
        addClip(isVideo ? 'v1' : 'a1', {
          fileHandle: ingested.handle,
          previewUrl: ingested.previewUrl,
          inPoint: 0,
          outPoint: 10,
          duration: 10,
          trackId: isVideo ? 'v1' : 'a1',
          filters: [],
          blendMode: 'normal',
          name: ingested.name,
          transform: { scale: 1, x: 0, y: 0 },
          opacity: 1,
          volume: 1,
          type: isVideo ? 'video' : isAudio ? 'audio' : 'image'
        });
      } catch (err) {
        console.error('Failed to ingest', err);
      }
    }
  };

  const addTextClip = () => {
    addClip('v2', {
      fileHandle: null,
      inPoint: useEditorStore.getState().playheadTime,
      outPoint: useEditorStore.getState().playheadTime + 5,
      duration: 5,
      trackId: 'v2',
      filters: [],
      blendMode: 'normal',
      name: 'Default Text',
      transform: { scale: 1, x: 0, y: 0 },
      opacity: 1,
      volume: 1,
      type: 'text',
      text: 'New Text'
    });
  };

  const effects = [
    { id: 'glitch', name: 'Glitch Transition', type: 'transition' },
    { id: 'light-leak', name: 'Light Leak', type: 'transition' },
    { id: 'smooth-zoom', name: 'Smooth Zoom', type: 'transition' },
    { id: 'motion-blur', name: 'Motion Blur', type: 'effect' },
  ];

  return (
    <div 
      className={`h-full w-64 bg-[#111] border-r border-[#222] flex flex-col relative ${isDragging ? 'ring-2 ring-indigo-500' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <div className="flex border-b border-[#222]">
        <button 
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider ${activeTab === 'media' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}
          onClick={() => setActiveTab('media')}
        >
          Media
        </button>
        <button 
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider ${activeTab === 'text' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}
          onClick={() => setActiveTab('text')}
        >
          Text
        </button>
        <button 
          className={`flex-1 py-3 text-xs font-semibold uppercase tracking-wider ${activeTab === 'effects' ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}
          onClick={() => setActiveTab('effects')}
        >
          Effects
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {activeTab === 'media' && (
          <>
            {isDragging && (
              <div className="absolute inset-0 bg-indigo-500/10 backdrop-blur-sm z-10 flex items-center justify-center">
                <p className="text-indigo-400 font-medium">Drop media to ingest (OPFS)</p>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-2">
              {mediaItems.map((item) => (
                <div key={item.id} className="aspect-video bg-[#222] rounded-md overflow-hidden relative group cursor-pointer hover:ring-1 ring-indigo-500 transition-all">
                  {item.previewUrl && item.type.includes('video') ? (
                    <video src={item.previewUrl} className="w-full h-full object-cover opacity-50" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      {item.type.includes('video') ? <Film className="w-6 h-6 text-gray-600" /> : <Music className="w-6 h-6 text-gray-600" />}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                    <p className="text-[10px] text-gray-300 truncate">{item.name}</p>
                  </div>
                </div>
              ))}
              {mediaItems.length === 0 && !isDragging && (
                <div className="col-span-2 text-center p-8 text-gray-600 text-xs flex flex-col items-center gap-2">
                  <UploadCloud className="w-8 h-8 opacity-50" />
                  Drag & drop video files here
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'text' && (
          <div className="grid grid-cols-2 gap-2">
            <div 
              onClick={addTextClip}
              className="aspect-video bg-[#222] rounded-md flex items-center justify-center cursor-pointer hover:ring-1 ring-indigo-500 transition-all group"
            >
              <Type className="w-6 h-6 text-gray-500 group-hover:text-indigo-400" />
            </div>
          </div>
        )}

        {activeTab === 'effects' && (
          <div className="grid grid-cols-2 gap-2">
            {effects.map(effect => (
              <div 
                key={effect.id}
                draggable
                className="aspect-video bg-[#222] rounded-md flex flex-col items-center justify-center cursor-grab active:cursor-grabbing hover:ring-1 ring-indigo-500 transition-all group"
              >
                <Sparkles className="w-6 h-6 text-indigo-400 mb-1" />
                <span className="text-[9px] text-gray-400 text-center px-1 leading-tight">{effect.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
