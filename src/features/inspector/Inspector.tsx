import React from 'react';
import { SlidersHorizontal, Type as TypeIcon, Image as ImageIcon, Volume2, Diamond, Wand2, Sparkles, Mic2 } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

export function Inspector() {
  const { selectedClipId, clips, updateClip, playheadTime } = useEditorStore();
  
  const clip = selectedClipId ? clips[selectedClipId] : null;

  if (!clip) {
    return (
      <div className="h-full w-full bg-[#0a0a0a] flex flex-col items-center justify-center text-gray-500 p-4 text-center">
        <SlidersHorizontal className="w-8 h-8 mb-4 opacity-50" />
        <p className="text-xs">Select a clip in the timeline to view and edit its properties.</p>
      </div>
    );
  }

  const handleKeyframe = (property: string, value: number) => {
    const currentKeyframes = clip.keyframes?.[property] || [];
    const newKeyframe = { time: playheadTime - clip.inPoint, value, easing: 'bezier' as const };
    
    // Replace if exists at same time, else add
    const filtered = currentKeyframes.filter(k => Math.abs(k.time - newKeyframe.time) > 0.1);
    
    updateClip(clip.id, {
      keyframes: {
        ...clip.keyframes,
        [property]: [...filtered, newKeyframe].sort((a, b) => a.time - b.time)
      }
    });
  };

  const hasKeyframe = (property: string) => {
    const localTime = playheadTime - clip.inPoint;
    return clip.keyframes?.[property]?.some(k => Math.abs(k.time - localTime) < 0.1) || false;
  };

  const KeyframeButton = ({ property, value }: { property: string, value: number }) => {
    const active = hasKeyframe(property);
    return (
      <button 
        onClick={() => handleKeyframe(property, value)}
        className={`p-1 rounded hover:bg-[#333] transition-colors ${active ? 'text-indigo-400' : 'text-gray-600'}`}
        title="Add/Remove Keyframe"
      >
        <Diamond className="w-3 h-3" fill={active ? "currentColor" : "none"} />
      </button>
    );
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-[#222] sticky top-0 bg-[#0a0a0a] z-10">
        <h2 className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
          {clip.type === 'video' ? <ImageIcon className="w-4 h-4" /> : clip.type === 'text' ? <TypeIcon className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          Inspector
        </h2>
        <p className="text-[10px] text-gray-500 mt-1 truncate">{clip.name}</p>
      </div>

      <div className="p-4 space-y-6">
        
        {/* AI Features Section */}
        {(clip.type === 'video' || clip.type === 'image' || clip.type === 'audio') && (
          <div className="space-y-3">
            <h3 className="text-[11px] font-medium text-indigo-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI Magic
            </h3>
            
            {clip.type === 'video' && (
              <>
                <button 
                  onClick={() => updateClip(clip.id, { backgroundRemoved: !clip.backgroundRemoved })}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded border text-xs transition-colors ${
                    clip.backgroundRemoved ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-[#1a1a1a] border-[#333] text-gray-300 hover:border-[#444]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4" />
                    <span>Remove Background</span>
                  </div>
                  <div className={`w-6 h-3 rounded-full relative ${clip.backgroundRemoved ? 'bg-indigo-500' : 'bg-[#333]'}`}>
                    <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${clip.backgroundRemoved ? 'left-3.5' : 'left-0.5'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => updateClip(clip.id, { opticalFlow: !clip.opticalFlow })}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded border text-xs transition-colors ${
                    clip.opticalFlow ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-[#1a1a1a] border-[#333] text-gray-300 hover:border-[#444]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Optical Flow Slow-Mo</span>
                  </div>
                  <div className={`w-6 h-3 rounded-full relative ${clip.opticalFlow ? 'bg-indigo-500' : 'bg-[#333]'}`}>
                    <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${clip.opticalFlow ? 'left-3.5' : 'left-0.5'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => updateClip(clip.id, { bodyTracking: !clip.bodyTracking })}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded border text-xs transition-colors ${
                    clip.bodyTracking ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-[#1a1a1a] border-[#333] text-gray-300 hover:border-[#444]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Body Tracking & Effects</span>
                  </div>
                  <div className={`w-6 h-3 rounded-full relative ${clip.bodyTracking ? 'bg-indigo-500' : 'bg-[#333]'}`}>
                    <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${clip.bodyTracking ? 'left-3.5' : 'left-0.5'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => updateClip(clip.id, { faceRetouch: !clip.faceRetouch })}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded border text-xs transition-colors ${
                    clip.faceRetouch ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-[#1a1a1a] border-[#333] text-gray-300 hover:border-[#444]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Face Beauty Retouch</span>
                  </div>
                  <div className={`w-6 h-3 rounded-full relative ${clip.faceRetouch ? 'bg-indigo-500' : 'bg-[#333]'}`}>
                    <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${clip.faceRetouch ? 'left-3.5' : 'left-0.5'}`} />
                  </div>
                </button>
              </>
            )}

            {clip.type === 'audio' && (
              <button 
                onClick={() => updateClip(clip.id, { audioEnhanced: !clip.audioEnhanced })}
                className={`w-full flex items-center justify-between px-3 py-2 rounded border text-xs transition-colors ${
                  clip.audioEnhanced ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-[#1a1a1a] border-[#333] text-gray-300 hover:border-[#444]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Mic2 className="w-4 h-4" />
                  <span>Enhance Voice & Denoise</span>
                </div>
                <div className={`w-6 h-3 rounded-full relative ${clip.audioEnhanced ? 'bg-indigo-500' : 'bg-[#333]'}`}>
                  <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all ${clip.audioEnhanced ? 'left-3.5' : 'left-0.5'}`} />
                </div>
              </button>
            )}
          </div>
        )}

        {/* Transform Section */}
        {(clip.type === 'video' || clip.type === 'image' || clip.type === 'text') && (
          <div className="space-y-4 pt-4 border-t border-[#222]">
            <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Transform</h3>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-300">
                <div className="flex items-center gap-1">
                  <KeyframeButton property="transform.scale" value={clip.transform.scale} />
                  <span>Scale</span>
                </div>
                <span>{Math.round(clip.transform.scale * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="3" step="0.01" 
                value={clip.transform.scale}
                onChange={(e) => updateClip(clip.id, { transform: { ...clip.transform, scale: parseFloat(e.target.value) } })}
                className="w-full accent-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 flex items-center gap-1">
                  <KeyframeButton property="transform.x" value={clip.transform.x} />
                  Position X
                </label>
                <input 
                  type="number" 
                  value={clip.transform.x}
                  onChange={(e) => updateClip(clip.id, { transform: { ...clip.transform, x: parseInt(e.target.value) || 0 } })}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded px-2 py-1 text-xs text-white focus:border-indigo-500 outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 flex items-center gap-1">
                  <KeyframeButton property="transform.y" value={clip.transform.y} />
                  Position Y
                </label>
                <input 
                  type="number" 
                  value={clip.transform.y}
                  onChange={(e) => updateClip(clip.id, { transform: { ...clip.transform, y: parseInt(e.target.value) || 0 } })}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded px-2 py-1 text-xs text-white focus:border-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Color Grading Section */}
        {(clip.type === 'video' || clip.type === 'image') && (
          <div className="space-y-4 pt-4 border-t border-[#222]">
            <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Color Grading</h3>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500">LUT (Look-Up Table)</label>
              <select 
                value={clip.lut || 'none'}
                onChange={(e) => updateClip(clip.id, { lut: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-[#333] rounded px-2 py-1.5 text-xs text-white focus:border-indigo-500 outline-none"
              >
                <option value="none">None</option>
                <option value="cinematic-teal-orange">Cinematic (Teal & Orange)</option>
                <option value="vintage-film">Vintage Film</option>
                <option value="cyberpunk">Cyberpunk Neon</option>
                <option value="bw-high-contrast">B&W High Contrast</option>
              </select>
            </div>
          </div>
        )}

        {/* Opacity Section */}
        {(clip.type === 'video' || clip.type === 'image' || clip.type === 'text') && (
          <div className="space-y-4 pt-4 border-t border-[#222]">
            <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Compositing</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-300">
                <div className="flex items-center gap-1">
                  <KeyframeButton property="opacity" value={clip.opacity} />
                  <span>Opacity</span>
                </div>
                <span>{Math.round(clip.opacity * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="1" step="0.01" 
                value={clip.opacity}
                onChange={(e) => updateClip(clip.id, { opacity: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500">Blend Mode</label>
              <select 
                value={clip.blendMode}
                onChange={(e) => updateClip(clip.id, { blendMode: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-[#333] rounded px-2 py-1.5 text-xs text-white focus:border-indigo-500 outline-none"
              >
                <option value="normal">Normal</option>
                <option value="multiply">Multiply</option>
                <option value="screen">Screen</option>
                <option value="overlay">Overlay</option>
              </select>
            </div>
          </div>
        )}

        {/* Audio Section */}
        {(clip.type === 'video' || clip.type === 'audio') && (
          <div className="space-y-4 pt-4 border-t border-[#222]">
            <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Audio</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-300">
                <div className="flex items-center gap-1">
                  <KeyframeButton property="volume" value={clip.volume} />
                  <span>Volume</span>
                </div>
                <span>{Math.round(clip.volume * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="2" step="0.01" 
                value={clip.volume}
                onChange={(e) => updateClip(clip.id, { volume: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>
          </div>
        )}

        {/* Text Section */}
        {clip.type === 'text' && (
          <div className="space-y-4 pt-4 border-t border-[#222]">
            <h3 className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Text Content</h3>
            <textarea 
              value={clip.text || ''}
              onChange={(e) => updateClip(clip.id, { text: e.target.value })}
              className="w-full bg-[#1a1a1a] border border-[#333] rounded p-2 text-xs text-white focus:border-indigo-500 outline-none min-h-[80px]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
