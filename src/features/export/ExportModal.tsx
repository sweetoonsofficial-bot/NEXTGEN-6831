import React, { useState, useEffect } from 'react';
import { X, Download, Settings, Video, FileAudio, MonitorPlay } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface ExportModalProps {
  onClose: () => void;
}

export function ExportModal({ onClose }: ExportModalProps) {
  const { isExporting, exportProgress, setExporting } = useEditorStore();
  const [resolution, setResolution] = useState('1080p');
  const [format, setFormat] = useState('mp4');
  const [frameRate, setFrameRate] = useState('60fps');

  const handleExport = () => {
    setExporting(true, 0);
    
    // Simulate export progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setExporting(false, 100);
        setTimeout(() => {
          onClose();
          // In a real app, this would trigger a file download
          alert('Export complete! Your video has been saved.');
        }, 500);
      }
      setExporting(true, progress);
    }, 200);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center">
      <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl w-[500px] shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#2A2A2A]">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Download className="w-5 h-5 text-blue-500" />
            Export Video
          </h2>
          {!isExporting && (
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-6">
          {isExporting ? (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-24 h-24 rounded-full border-4 border-[#2A2A2A] border-t-blue-500 animate-spin" />
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-1">Rendering Video...</h3>
                <p className="text-gray-400 font-mono">{Math.round(exportProgress)}%</p>
              </div>
              <div className="w-full h-2 bg-[#2A2A2A] rounded-full overflow-hidden mt-4">
                <div 
                  className="h-full bg-blue-500 transition-all duration-200"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Please do not close this window.</p>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-4 p-4 bg-[#1A1A1A] rounded-lg border border-[#2A2A2A]">
                <div className="w-32 h-20 bg-black rounded border border-[#333] flex items-center justify-center overflow-hidden shrink-0">
                  <MonitorPlay className="w-8 h-8 text-gray-600" />
                </div>
                <div className="flex-1">
                  <input 
                    type="text" 
                    defaultValue="NextGen_Project_v1" 
                    className="w-full bg-transparent border-b border-[#333] focus:border-blue-500 outline-none text-white font-medium pb-1 mb-2"
                  />
                  <p className="text-xs text-gray-400">Estimated size: ~45 MB</p>
                  <p className="text-xs text-gray-400">Duration: 00:15:30</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Resolution</span>
                  <select 
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    className="bg-[#1A1A1A] border border-[#333] rounded px-3 py-1.5 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="720p">720p (HD)</option>
                    <option value="1080p">1080p (FHD)</option>
                    <option value="2k">2K (QHD)</option>
                    <option value="4k">4K (UHD)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Format</span>
                  <select 
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="bg-[#1A1A1A] border border-[#333] rounded px-3 py-1.5 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="mp4">MP4</option>
                    <option value="mov">MOV</option>
                    <option value="gif">GIF</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">Frame Rate</span>
                  <select 
                    value={frameRate}
                    onChange={(e) => setFrameRate(e.target.value)}
                    className="bg-[#1A1A1A] border border-[#333] rounded px-3 py-1.5 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="24fps">24 fps (Cinematic)</option>
                    <option value="30fps">30 fps</option>
                    <option value="60fps">60 fps (Smooth)</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {!isExporting && (
          <div className="p-4 border-t border-[#2A2A2A] flex justify-end gap-3 bg-[#1A1A1A]">
            <button 
              onClick={onClose}
              className="px-4 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-[#2A2A2A] transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleExport}
              className="px-6 py-2 rounded-md text-sm font-medium text-white bg-[#2E6BFF] hover:bg-[#1E5BFF] transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
