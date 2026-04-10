import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { temporal } from 'zundo';
import { v4 as uuidv4 } from 'uuid';

export interface Keyframe {
  time: number;
  value: number;
  easing: 'linear' | 'ease-in' | 'ease-out' | 'bezier';
}

export interface Clip {
  id: string;
  fileHandle: FileSystemFileHandle | null;
  previewUrl?: string;
  inPoint: number;
  outPoint: number;
  duration: number;
  trackId: string;
  filters: string[];
  blendMode: string;
  name: string;
  transform: { scale: number; x: number; y: number };
  opacity: number;
  volume: number;
  type: 'video' | 'audio' | 'text' | 'image';
  text?: string;
  // Advanced Features
  keyframes?: Record<string, Keyframe[]>; // e.g., { 'transform.scale': [...] }
  lut?: string; // Color grading LUT
  backgroundRemoved?: boolean;
  audioEnhanced?: boolean;
  opticalFlow?: boolean;
  bodyTracking?: boolean;
  faceRetouch?: boolean;
}

export interface Track {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'effect' | 'adjustment';
  clips: string[];
}

export interface AIContext {
  currentTask: string | null;
  progress: number;
  status: 'idle' | 'processing' | 'complete' | 'error';
}

export interface HardwareStats {
  gpuMemoryUsage: number;
  droppedFrames: number;
  fps: number;
}

export type Tool = 'select' | 'blade' | 'text' | 'hand';

interface EditorState {
  tracks: Record<string, Track>;
  trackOrder: string[];
  clips: Record<string, Clip>;
  playheadTime: number;
  isPlaying: boolean;
  hardwareStats: HardwareStats;
  aiContext: AIContext;
  activeTool: Tool;
  selectedClipId: string | null;
  isExporting: boolean;
  exportProgress: number;
  
  addClip: (trackId: string, clip: Omit<Clip, 'id'>) => void;
  updateClip: (id: string, updates: Partial<Clip>) => void;
  deleteClip: (id: string) => void;
  splitClip: (id: string, time: number) => void;
  updatePlayhead: (time: number) => void;
  togglePlayback: () => void;
  updateHardwareStats: (stats: Partial<HardwareStats>) => void;
  setAITask: (task: string, progress?: number, status?: AIContext['status']) => void;
  setActiveTool: (tool: Tool) => void;
  setSelectedClipId: (id: string | null) => void;
  setExporting: (isExporting: boolean, progress?: number) => void;
  executeAIPrompt: (prompt: string) => string;
}

export const useEditorStore = create<EditorState>()(
  temporal(
    subscribeWithSelector((set, get) => ({
      tracks: {
        'v2': { id: 'v2', name: 'V2', type: 'video', clips: [] },
        'v1': { id: 'v1', name: 'V1', type: 'video', clips: [] },
        'a1': { id: 'a1', name: 'A1', type: 'audio', clips: [] },
        'a2': { id: 'a2', name: 'A2', type: 'audio', clips: [] },
      },
      trackOrder: ['v2', 'v1', 'a1', 'a2'],
      clips: {},
      playheadTime: 0,
      isPlaying: false,
      activeTool: 'select',
      selectedClipId: null,
      isExporting: false,
      exportProgress: 0,
      hardwareStats: {
        gpuMemoryUsage: 0,
        droppedFrames: 0,
        fps: 60,
      },
      aiContext: {
        currentTask: null,
        progress: 0,
        status: 'idle',
      },

      addClip: (trackId, clipData) => set((state) => {
        const id = uuidv4();
        const newClip = { ...clipData, id };
        const track = state.tracks[trackId];
        if (!track) return state;

        return {
          clips: { ...state.clips, [id]: newClip },
          tracks: {
            ...state.tracks,
            [trackId]: {
              ...track,
              clips: [...track.clips, id],
            },
          },
        };
      }),

      updateClip: (id, updates) => set((state) => {
        const clip = state.clips[id];
        if (!clip) return state;
        return {
          clips: { ...state.clips, [id]: { ...clip, ...updates } }
        };
      }),

      deleteClip: (id) => set((state) => {
        const clip = state.clips[id];
        if (!clip) return state;
        
        const newClips = { ...state.clips };
        delete newClips[id];

        const track = state.tracks[clip.trackId];
        const newTrackClips = track.clips.filter(cId => cId !== id);

        return {
          clips: newClips,
          tracks: {
            ...state.tracks,
            [clip.trackId]: { ...track, clips: newTrackClips }
          },
          selectedClipId: state.selectedClipId === id ? null : state.selectedClipId
        };
      }),

      splitClip: (id, time) => set((state) => {
        const clip = state.clips[id];
        if (!clip || time <= clip.inPoint || time >= clip.inPoint + clip.duration) return state;

        const splitPoint = time - clip.inPoint;
        const newClipId = uuidv4();
        
        const updatedOriginalClip = { ...clip, duration: splitPoint };
        const newClip = { 
          ...clip, 
          id: newClipId, 
          inPoint: time, 
          duration: clip.duration - splitPoint,
          outPoint: clip.outPoint
        };

        const track = state.tracks[clip.trackId];
        const clipIndex = track.clips.indexOf(id);
        const newTrackClips = [...track.clips];
        newTrackClips.splice(clipIndex + 1, 0, newClipId);

        return {
          clips: { ...state.clips, [id]: updatedOriginalClip, [newClipId]: newClip },
          tracks: {
            ...state.tracks,
            [clip.trackId]: { ...track, clips: newTrackClips }
          }
        };
      }),

      updatePlayhead: (time) => set({ playheadTime: Math.max(0, time) }),
      
      togglePlayback: () => set((state) => ({ isPlaying: !state.isPlaying })),
      
      updateHardwareStats: (stats) => set((state) => ({
        hardwareStats: { ...state.hardwareStats, ...stats }
      })),

      setAITask: (task, progress = 0, status = 'processing') => set((state) => ({
        aiContext: { ...state.aiContext, currentTask: task, progress, status }
      })),

      setActiveTool: (tool) => set({ activeTool: tool }),
      
      setSelectedClipId: (id) => set({ selectedClipId: id }),

      setExporting: (isExporting, progress = 0) => set({ isExporting, exportProgress: progress }),

      executeAIPrompt: (prompt) => {
        const state = get();
        const lowerPrompt = prompt.toLowerCase();
        let response = "I couldn't understand that command. Try asking me to 'remove background', 'add dramatic music', or 'make it black and white'.";
        let stateUpdated = false;
        const newClips = { ...state.clips };

        // 1. Color Grading / Filters
        if (lowerPrompt.includes('black and white') || lowerPrompt.includes('b&w') || lowerPrompt.includes('grayscale')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'video' || newClips[id].type === 'image') {
              newClips[id] = { ...newClips[id], filters: [...newClips[id].filters, 'grayscale'] };
            }
          });
          response = "Applied Black & White filter to all visual clips.";
          stateUpdated = true;
        }

        // 2. AI Magic (Background Removal, Slow Mo, Face Beauty)
        if (lowerPrompt.includes('remove background') || lowerPrompt.includes('isolate subject')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'video' || newClips[id].type === 'image') {
              newClips[id] = { ...newClips[id], backgroundRemoved: true };
            }
          });
          response = "AI Background Removal applied to all visual clips.";
          stateUpdated = true;
        }

        if (lowerPrompt.includes('slow motion') || lowerPrompt.includes('slow mo')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'video') {
              newClips[id] = { ...newClips[id], opticalFlow: true, duration: newClips[id].duration * 2 };
            }
          });
          response = "Applied Optical Flow Slow-Mo to video clips. Durations have been extended.";
          stateUpdated = true;
        }

        if (lowerPrompt.includes('face beauty') || lowerPrompt.includes('retouch face')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'video' || newClips[id].type === 'image') {
              newClips[id] = { ...newClips[id], faceRetouch: true };
            }
          });
          response = "Face Beauty Retouch applied to visual clips.";
          stateUpdated = true;
        }

        // 3. Audio Edits
        if (lowerPrompt.includes('remove silence')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'audio' || newClips[id].type === 'video') {
              newClips[id] = { ...newClips[id], duration: newClips[id].duration * 0.8 }; // Mock shortening
            }
          });
          response = "Analyzed audio and removed silent segments. Clips have been shortened.";
          stateUpdated = true;
        }

        if (lowerPrompt.includes('mute') || lowerPrompt.includes('remove audio')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'audio' || newClips[id].type === 'video') {
              newClips[id] = { ...newClips[id], volume: 0 };
            }
          });
          response = "Muted all audio and video clips.";
          stateUpdated = true;
        }

        // 4. Transform Edits
        if (lowerPrompt.includes('zoom in')) {
          Object.keys(newClips).forEach(id => {
            if (newClips[id].type === 'video' || newClips[id].type === 'image') {
              newClips[id] = { ...newClips[id], transform: { ...newClips[id].transform, scale: 1.5 } };
            }
          });
          response = "Zoomed in on all visual clips by 150%.";
          stateUpdated = true;
        }

        // 5. Add Assets (Audio, Text)
        if (lowerPrompt.includes('dramatic music') || lowerPrompt.includes('add music')) {
          const id = uuidv4();
          const newClip: Clip = {
            id, fileHandle: null, inPoint: 0, outPoint: 0, duration: 15, trackId: 'a1',
            filters: [], blendMode: 'normal', name: 'Cinematic Epic Trailer.mp3',
            transform: { scale: 1, x: 0, y: 0 }, opacity: 1, volume: 1, type: 'audio'
          };
          newClips[id] = newClip;
          const track = state.tracks['a1'];
          set({
            clips: newClips,
            tracks: { ...state.tracks, 'a1': { ...track, clips: [...track.clips, id] } }
          });
          return "Added 'Cinematic Epic Trailer' to Audio Track 1.";
        }

        if (lowerPrompt.includes('add text') || lowerPrompt.includes('add title')) {
          const id = uuidv4();
          const newClip: Clip = {
            id, fileHandle: null, inPoint: state.playheadTime, outPoint: state.playheadTime, duration: 5, trackId: 'v2',
            filters: [], blendMode: 'normal', name: 'AI Generated Title', text: 'AI Generated Title',
            transform: { scale: 1, x: 0, y: 0 }, opacity: 1, volume: 1, type: 'text'
          };
          newClips[id] = newClip;
          const track = state.tracks['v2'];
          set({
            clips: newClips,
            tracks: { ...state.tracks, 'v2': { ...track, clips: [...track.clips, id] } }
          });
          return "Added a new text title at the current playhead position on Video Track 2.";
        }

        if (stateUpdated) {
          set({ clips: newClips });
        }
        
        return response;
      }
    })),
    {
      partialize: (state) => {
        // Don't save playhead time or hardware stats in undo history
        const { playheadTime, hardwareStats, isPlaying, aiContext, isExporting, exportProgress, ...rest } = state;
        return rest;
      },
    }
  )
);
