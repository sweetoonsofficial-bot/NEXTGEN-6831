import React, { useRef } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { useEditorStore } from '../../store/useEditorStore';

export function Timeline() {
  const { 
    tracks, 
    trackOrder, 
    clips, 
    playheadTime, 
    updatePlayhead, 
    activeTool, 
    selectedClipId, 
    setSelectedClipId, 
    splitClip,
    deleteClip,
    updateClip
  } = useEditorStore();
  
  const pixelsPerSecond = 100; // Zoom level
  const timelineRef = useRef<HTMLDivElement>(null);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + timelineRef.current.scrollLeft;
    updatePlayhead(x / pixelsPerSecond);
  };

  const handleClipClick = (e: React.MouseEvent, clipId: string) => {
    e.stopPropagation();
    
    if (activeTool === 'select') {
      setSelectedClipId(clipId);
    } else if (activeTool === 'blade') {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left + timelineRef.current.scrollLeft;
      const clip = clips[clipId];
      const timeToSplit = clickX / pixelsPerSecond;
      splitClip(clipId, timeToSplit);
    }
  };

  const handleDragEnd = (clipId: string, info: PanInfo) => {
    const clip = clips[clipId];
    if (!clip) return;

    // Calculate new inPoint based on drag offset
    let newInPoint = clip.inPoint + (info.offset.x / pixelsPerSecond);
    newInPoint = Math.max(0, newInPoint); // Prevent dragging before 0

    // Magnetic Snapping Logic
    const snapThreshold = 0.2; // seconds
    let snapped = false;

    // Check all other clips for snapping points
    Object.values(clips).forEach(otherClip => {
      if (otherClip.id === clipId) return;

      // Snap start to other end
      if (Math.abs(newInPoint - otherClip.outPoint) < snapThreshold) {
        newInPoint = otherClip.outPoint;
        snapped = true;
      }
      // Snap end to other start
      else if (Math.abs((newInPoint + clip.duration) - otherClip.inPoint) < snapThreshold) {
        newInPoint = otherClip.inPoint - clip.duration;
        snapped = true;
      }
      // Snap start to other start
      else if (Math.abs(newInPoint - otherClip.inPoint) < snapThreshold) {
        newInPoint = otherClip.inPoint;
        snapped = true;
      }
    });

    // Snap to playhead
    if (!snapped && Math.abs(newInPoint - playheadTime) < snapThreshold) {
      newInPoint = playheadTime;
    }

    updateClip(clipId, { inPoint: newInPoint });
  };

  // Handle keyboard delete
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedClipId) {
        // Prevent deleting if typing in an input
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
        deleteClip(selectedClipId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedClipId, deleteClip]);

  return (
    <div className="h-full w-full bg-[#111] flex flex-col border-t border-[#222] overflow-hidden select-none">
      {/* Timeline Header (Time Ruler) */}
      <div 
        className="h-8 bg-[#1a1a1a] border-b border-[#333] relative cursor-text overflow-hidden"
        onClick={handleTimelineClick}
      >
        <div className="absolute inset-0" style={{ transform: `translateX(${- (timelineRef.current?.scrollLeft || 0)}px)` }}>
          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-[-1000px] w-px bg-red-500 z-50 pointer-events-none"
            style={{ left: `${playheadTime * pixelsPerSecond}px` }}
          >
            <div className="absolute top-0 left-[-4px] w-0 h-0 border-l-[4px] border-r-[4px] border-t-[6px] border-l-transparent border-r-transparent border-t-red-500" />
          </div>
          
          {/* Ruler Marks (Simulated) */}
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100%', width: '10000px' }} />
        </div>
      </div>
      
      {/* Tracks Container */}
      <div 
        className="flex-1 overflow-y-auto overflow-x-auto relative"
        ref={timelineRef}
      >
        <div className="min-w-max pb-10" style={{ width: '10000px' }}>
          {trackOrder.map((trackId) => {
            const track = tracks[trackId];
            return (
              <div key={trackId} className="flex h-20 border-b border-[#222]">
                {/* Track Header */}
                <div className="w-24 bg-[#1a1a1a] border-r border-[#333] flex-shrink-0 flex items-center px-2 sticky left-0 z-20">
                  <span className="text-xs font-medium text-gray-400">{track.name}</span>
                </div>
                
                {/* Track Content */}
                <div className="flex-1 relative bg-[#0a0a0a]" onClick={handleTimelineClick}>
                  {track.clips.map((clipId) => {
                    const clip = clips[clipId];
                    if (!clip) return null;
                    
                    const isSelected = selectedClipId === clipId;
                    
                    return (
                      <motion.div
                        key={clipId}
                        drag={activeTool === 'select' ? "x" : false}
                        dragMomentum={false}
                        onDragEnd={(_, info) => handleDragEnd(clipId, info)}
                        onClick={(e) => handleClipClick(e, clipId)}
                        className={`absolute top-1 bottom-1 rounded-md border overflow-hidden ${
                          activeTool === 'blade' ? 'cursor-crosshair' : activeTool === 'select' ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
                        } ${
                          isSelected ? 'border-white ring-1 ring-white z-20' : 'border-white/10 z-10'
                        } ${
                          clip.type === 'video' ? 'bg-blue-600/80' : 
                          clip.type === 'audio' ? 'bg-emerald-600/80' : 
                          clip.type === 'text' ? 'bg-purple-600/80' : 'bg-gray-600/80'
                        }`}
                        style={{
                          left: clip.inPoint * pixelsPerSecond,
                          width: clip.duration * pixelsPerSecond,
                        }}
                      >
                        <div className="px-2 py-1 text-[10px] text-white font-medium truncate flex justify-between items-center bg-black/20">
                          <span>{clip.name}</span>
                          {clip.backgroundRemoved && <span className="text-[8px] bg-indigo-500 px-1 rounded">No BG</span>}
                        </div>
                        
                        {/* Mock Audio Waveform */}
                        {(clip.type === 'audio' || clip.type === 'video') && (
                          <div className="absolute bottom-0 left-0 right-0 h-1/2 flex items-end justify-around opacity-50 px-1 overflow-hidden pointer-events-none">
                            {Array.from({ length: Math.max(10, Math.floor(clip.duration * 5)) }).map((_, i) => (
                              <div 
                                key={i} 
                                className="w-1 bg-white rounded-t-sm" 
                                style={{ height: `${20 + Math.random() * 80}%` }} 
                              />
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
