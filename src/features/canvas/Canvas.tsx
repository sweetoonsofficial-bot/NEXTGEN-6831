import React, { useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../../store/useEditorStore';

export function Canvas() {
  const { clips, trackOrder, tracks, playheadTime, isPlaying, updatePlayhead } = useEditorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement>>({});
  const requestRef = useRef<number>();

  // Find which clips should be visible at the current playhead time
  const getVisibleClips = () => {
    const visible: any[] = [];
    // Render from bottom track to top track
    [...trackOrder].reverse().forEach(trackId => {
      const track = tracks[trackId];
      if (track.type === 'audio') return; // Skip audio for canvas

      track.clips.forEach(clipId => {
        const clip = clips[clipId];
        if (clip && playheadTime >= clip.inPoint && playheadTime < clip.inPoint + clip.duration) {
          visible.push(clip);
        }
      });
    });
    return visible;
  };

  // Render loop
  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const visibleClips = getVisibleClips();

    visibleClips.forEach(clip => {
      ctx.save();
      
      // Apply opacity & blend mode
      ctx.globalAlpha = clip.opacity;
      ctx.globalCompositeOperation = clip.blendMode as GlobalCompositeOperation || 'source-over';

      // Apply transform (centered)
      ctx.translate(canvas.width / 2 + clip.transform.x, canvas.height / 2 + clip.transform.y);
      ctx.scale(clip.transform.scale, clip.transform.scale);

      if (clip.type === 'video' && clip.previewUrl) {
        let videoEl = videoRefs.current[clip.id];
        if (!videoEl) {
          videoEl = document.createElement('video');
          videoEl.src = clip.previewUrl;
          videoEl.muted = true;
          videoRefs.current[clip.id] = videoEl;
        }

        // Sync video time with playhead
        const clipLocalTime = playheadTime - clip.inPoint;
        if (Math.abs(videoEl.currentTime - clipLocalTime) > 0.1) {
          videoEl.currentTime = clipLocalTime;
        }

        // Draw video frame
        if (videoEl.readyState >= 2) {
          ctx.drawImage(videoEl, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
        }
      } else if (clip.type === 'text') {
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(clip.text || 'Text', 0, 0);
      }

      ctx.restore();
    });

    if (isPlaying) {
      // Very basic playback simulation (assuming 60fps)
      updatePlayhead(playheadTime + 1/60);
    }

    requestRef.current = requestAnimationFrame(render);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(render);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [playheadTime, isPlaying, clips, tracks]);

  return (
    <div className="w-full max-w-4xl aspect-video bg-black rounded-lg shadow-2xl border border-[#222] relative overflow-hidden flex items-center justify-center">
      <canvas 
        ref={canvasRef}
        width={1920}
        height={1080}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
