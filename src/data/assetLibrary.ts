// src/data/assetLibrary.ts

export interface Asset {
  id: string;
  name: string;
  thumbnail: string;
  duration?: string;
  category: string;
  author?: string;
  url?: string;
}

export const stockVideos: Asset[] = [
  { id: 'v1', name: 'Neon City Timelapse', thumbnail: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&q=80', duration: '00:15', category: 'Cinematic' },
  { id: 'v2', name: 'Mountain Drone', thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80', duration: '00:22', category: 'Nature' },
  { id: 'v3', name: 'Coffee Pour', thumbnail: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80', duration: '00:08', category: 'Vlog' },
  { id: 'v4', name: 'Cyberpunk Street', thumbnail: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400&q=80', duration: '00:12', category: 'Cinematic' },
  { id: 'v5', name: 'Ocean Waves', thumbnail: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=400&q=80', duration: '00:30', category: 'Nature' },
  { id: 'v6', name: 'Abstract Particles', thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80', duration: '00:10', category: 'Abstract' },
];

export const templates: Asset[] = [
  { id: 't1', name: 'TikTok Trend', thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80', duration: '00:15', category: 'Trending' },
  { id: 't2', name: 'Vlog Intro', thumbnail: 'https://images.unsplash.com/photo-1500989145603-8e7ef71d639e?w=400&q=80', duration: '00:05', category: 'Vlog' },
  { id: 't3', name: 'Cinematic Trailer', thumbnail: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80', duration: '00:30', category: 'Cinematic' },
  { id: 't4', name: 'Gaming Montage', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80', duration: '00:45', category: 'Gaming' },
];

export const elements: Asset[] = [
  { id: 'e1', name: 'Fire', thumbnail: '🔥', category: 'Emojis' },
  { id: 'e2', name: 'Sparkles', thumbnail: '✨', category: 'Emojis' },
  { id: 'e3', name: 'Skull', thumbnail: '💀', category: 'Emojis' },
  { id: 'e4', name: '100', thumbnail: '💯', category: 'Emojis' },
  { id: 'e5', name: 'Subscribe', thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100&q=80', category: 'Stickers' },
  { id: 'e6', name: 'Like Button', thumbnail: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=100&q=80', category: 'Stickers' },
  { id: 'e7', name: 'Arrow', thumbnail: '➡️', category: 'Emojis' },
  { id: 'e8', name: 'Warning', thumbnail: '⚠️', category: 'Emojis' },
];

export const textPresets: Asset[] = [
  // Titles
  { id: 'txt1', name: 'Bouncy Title', thumbnail: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)', category: 'Titles' },
  { id: 'txt6', name: 'Cinematic', thumbnail: 'linear-gradient(135deg, #141E30 0%, #243B55 100%)', category: 'Titles' },
  { id: 'txt7', name: 'Minimalist', thumbnail: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)', category: 'Titles' },
  { id: 'txt8', name: 'Bold Impact', thumbnail: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)', category: 'Titles' },
  // Effects
  { id: 'txt2', name: 'Glitch Text', thumbnail: 'linear-gradient(135deg, #2E3192 0%, #1BFFFF 100%)', category: 'Effects' },
  { id: 'txt3', name: 'Neon Glow', thumbnail: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)', category: 'Effects' },
  { id: 'txt9', name: 'Fire Text', thumbnail: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)', category: 'Effects' },
  { id: 'txt10', name: 'Hacker Matrix', thumbnail: 'linear-gradient(135deg, #000000 0%, #0f9b0f 100%)', category: 'Effects' },
  { id: 'txt11', name: '3D Chrome', thumbnail: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', category: 'Effects' },
  // Basic & Captions
  { id: 'txt4', name: 'Typewriter', thumbnail: 'linear-gradient(135deg, #434343 0%, #000000 100%)', category: 'Basic' },
  { id: 'txt5', name: 'Subtitle Pro', thumbnail: 'linear-gradient(135deg, #8E2DE2 0%, #4A00E0 100%)', category: 'Captions' },
  { id: 'txt12', name: 'Karaoke Bouncy', thumbnail: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', category: 'Captions' },
  { id: 'txt13', name: 'News Ticker', thumbnail: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', category: 'Captions' },
  // Social
  { id: 'txt14', name: 'Social Lower Third', thumbnail: 'linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)', category: 'Social' },
  { id: 'txt15', name: 'Subscribe Pop', thumbnail: 'linear-gradient(135deg, #f00000 0%, #dc281e 100%)', category: 'Social' },
  { id: 'txt16', name: 'Gaming Tag', thumbnail: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', category: 'Social' },
];

export const filters: Asset[] = [
  // Cinematic
  { id: 'f1', name: 'Oppenheimer', thumbnail: 'linear-gradient(to right, #8b7355, #d2b48c)', category: 'Cinematic' },
  { id: 'f4', name: 'Moody Teal', thumbnail: 'linear-gradient(to right, #004e66, #ff8c42)', category: 'Cinematic' },
  { id: 'f7', name: 'Matrix Green', thumbnail: 'linear-gradient(to right, #000000, #0f9b0f)', category: 'Cinematic' },
  { id: 'f8', name: 'Bleach Bypass', thumbnail: 'linear-gradient(to right, #d7d2cc, #304352)', category: 'Cinematic' },
  // Retro
  { id: 'f3', name: 'Vintage 90s', thumbnail: 'linear-gradient(to right, #c3a97e, #8a7350)', category: 'Retro' },
  { id: 'f9', name: 'Polaroid', thumbnail: 'linear-gradient(to right, #e6dada, #274046)', category: 'Retro' },
  { id: 'f10', name: 'Sepia', thumbnail: 'linear-gradient(to right, #704214, #c0a080)', category: 'Retro' },
  { id: 'f11', name: 'Film Grain', thumbnail: 'linear-gradient(to right, #434343, #000000)', category: 'Retro' },
  // Night & Cyberpunk
  { id: 'f2', name: 'Cyberpunk', thumbnail: 'linear-gradient(to right, #ff00ff, #00ffff)', category: 'Night' },
  { id: 'f12', name: 'Neon City', thumbnail: 'linear-gradient(to right, #b224ef, #7579ff)', category: 'Night' },
  { id: 'f13', name: 'Dark Academia', thumbnail: 'linear-gradient(to right, #2c3e50, #000000)', category: 'Night' },
  // Nature & Portrait
  { id: 'f6', name: 'Golden Hour', thumbnail: 'linear-gradient(to right, #ffb347, #ffcc33)', category: 'Nature' },
  { id: 'f14', name: 'Matcha', thumbnail: 'linear-gradient(to right, #56ab2f, #a8e063)', category: 'Nature' },
  { id: 'f15', name: 'Pastel Dream', thumbnail: 'linear-gradient(to right, #ffecd2, #fcb69f)', category: 'Portrait' },
  { id: 'f5', name: 'B&W Noir', thumbnail: 'linear-gradient(to right, #111, #888)', category: 'Portrait' },
];

export const transitions: Asset[] = [
  // Basic
  { id: 'tr6', name: 'Cross Dissolve', thumbnail: 'linear-gradient(to top, #cfd9df 0%, #e2ebf0 100%)', category: 'Basic' },
  { id: 'tr7', name: 'Fade to Black', thumbnail: 'linear-gradient(to top, #000000 0%, #434343 100%)', category: 'Basic' },
  { id: 'tr8', name: 'Fade to White', thumbnail: 'linear-gradient(to top, #ffffff 0%, #e0e0e0 100%)', category: 'Basic' },
  { id: 'tr4', name: 'Motion Blur', thumbnail: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', category: 'Basic' },
  // Camera
  { id: 'tr1', name: 'Smooth Zoom In', thumbnail: 'linear-gradient(45deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', category: 'Camera' },
  { id: 'tr9', name: 'Smooth Zoom Out', thumbnail: 'linear-gradient(45deg, #fecfef 0%, #ff9a9e 100%)', category: 'Camera' },
  { id: 'tr5', name: 'Whip Pan Left', thumbnail: 'linear-gradient(to right, #43e97b 0%, #38f9d7 100%)', category: 'Camera' },
  { id: 'tr10', name: 'Whip Pan Right', thumbnail: 'linear-gradient(to left, #43e97b 0%, #38f9d7 100%)', category: 'Camera' },
  { id: 'tr11', name: 'Spin CW', thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', category: 'Camera' },
  // Effects
  { id: 'tr2', name: 'Light Leak', thumbnail: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)', category: 'Effects' },
  { id: 'tr3', name: 'Glitch', thumbnail: 'linear-gradient(to top, #30cfd0 0%, #330867 100%)', category: 'Effects' },
  { id: 'tr12', name: 'Pixelize', thumbnail: 'linear-gradient(to top, #0ba360 0%, #3cba92 100%)', category: 'Effects' },
  { id: 'tr13', name: 'Burn', thumbnail: 'linear-gradient(to top, #ff0844 0%, #ffb199 100%)', category: 'Effects' },
  // Slide & Wipe
  { id: 'tr14', name: 'Slide Up', thumbnail: 'linear-gradient(to top, #a18cd1 0%, #fbc2eb 100%)', category: 'Slide' },
  { id: 'tr15', name: 'Wipe Right', thumbnail: 'linear-gradient(to right, #84fab0 0%, #8fd3f4 100%)', category: 'Slide' },
  { id: 'tr16', name: 'Page Turn', thumbnail: 'linear-gradient(to right, #fccb90 0%, #d57eeb 100%)', category: 'Slide' },
];

export const effects: Asset[] = [
  // Video Effects
  { id: 'ef1', name: 'HDR Enhance', thumbnail: 'linear-gradient(to right, #ffecd2 0%, #fcb69f 100%)', category: 'Video' },
  { id: 'ef2', name: 'Retro VHS', thumbnail: 'linear-gradient(to right, #30cfd0 0%, #330867 100%)', category: 'Video' },
  { id: 'ef3', name: 'Glitch', thumbnail: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', category: 'Video' },
  { id: 'ef4', name: 'Motion Blur', thumbnail: 'linear-gradient(to right, #43e97b 0%, #38f9d7 100%)', category: 'Video' },
  { id: 'ef5', name: 'Optical Flow Slow-Mo', thumbnail: 'linear-gradient(to right, #00c6fb 0%, #005bea 100%)', category: 'Video' },
  { id: 'ef11', name: 'CRT Scanlines', thumbnail: 'linear-gradient(to right, #434343 0%, #000000 100%)', category: 'Video' },
  { id: 'ef12', name: 'RGB Split', thumbnail: 'linear-gradient(to right, #ff0000 0%, #0000ff 100%)', category: 'Video' },
  { id: 'ef13', name: 'Earthquake Shake', thumbnail: 'linear-gradient(to right, #f83600 0%, #f9d423 100%)', category: 'Video' },
  { id: 'ef14', name: 'Camera Flash', thumbnail: 'linear-gradient(to right, #ffffff 0%, #e0e0e0 100%)', category: 'Video' },
  { id: 'ef15', name: 'Fisheye Lens', thumbnail: 'linear-gradient(to right, #a18cd1 0%, #fbc2eb 100%)', category: 'Video' },
  { id: 'ef16', name: 'Kaleidoscope', thumbnail: 'linear-gradient(to right, #ff9a9e 0%, #fecfef 100%)', category: 'Video' },
  { id: 'ef17', name: 'Vignette', thumbnail: 'radial-gradient(circle, #555555 0%, #000000 100%)', category: 'Video' },
  { id: 'ef18', name: 'Chromatic Aberration', thumbnail: 'linear-gradient(to right, #ff0844 0%, #ffb199 100%)', category: 'Video' },
  
  // Body Effects
  { id: 'ef6', name: 'Neon Outline', thumbnail: 'linear-gradient(to right, #fa709a 0%, #fee140 100%)', category: 'Body' },
  { id: 'ef7', name: 'Body Clone', thumbnail: 'linear-gradient(to right, #f83600 0%, #f9d423 100%)', category: 'Body' },
  { id: 'ef8', name: 'Glowing Eyes', thumbnail: 'linear-gradient(to right, #5ee7df 0%, #b490ca 100%)', category: 'Body' },
  { id: 'ef9', name: 'Flame Aura', thumbnail: 'linear-gradient(to right, #ff0844 0%, #ffb199 100%)', category: 'Body' },
  { id: 'ef10', name: 'Face Beauty', thumbnail: 'linear-gradient(to right, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', category: 'Body' },
  { id: 'ef19', name: 'Lightning Strike', thumbnail: 'linear-gradient(to right, #00c6fb 0%, #005bea 100%)', category: 'Body' },
  { id: 'ef20', name: 'Angel Wings', thumbnail: 'linear-gradient(to right, #e0c3fc 0%, #8ec5fc 100%)', category: 'Body' },
  { id: 'ef21', name: 'Demon Horns', thumbnail: 'linear-gradient(to right, #434343 0%, #000000 100%)', category: 'Body' },
  { id: 'ef22', name: 'Aura Shield', thumbnail: 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)', category: 'Body' },
  { id: 'ef23', name: 'Pixelate Face', thumbnail: 'linear-gradient(to right, #0ba360 0%, #3cba92 100%)', category: 'Body' },
  { id: 'ef24', name: 'Laser Eyes', thumbnail: 'linear-gradient(to right, #f12711 0%, #f5af19 100%)', category: 'Body' },
  { id: 'ef25', name: 'Thermal Vision', thumbnail: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #0000ff)', category: 'Body' },
  { id: 'ef26', name: 'Ghost Trail', thumbnail: 'linear-gradient(to right, #cfd9df 0%, #e2ebf0 100%)', category: 'Body' },
  { id: 'ef27', name: 'Sparkle Dust', thumbnail: 'linear-gradient(to right, #f6d365 0%, #fda085 100%)', category: 'Body' },
];

export const audioTracks: Asset[] = [
  { id: 'a1', name: 'Chill Lo-Fi Beats', thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80', duration: '06:12', category: 'Lo-Fi', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'a2', name: 'Cinematic Epic Trailer', thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80', duration: '07:05', category: 'Cinematic', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 'a3', name: 'Vlog Background Music', thumbnail: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=100&q=80', duration: '05:44', category: 'Vlog', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 'a4', name: 'Trending Pop Hit', thumbnail: 'https://images.unsplash.com/photo-1493225457124-a1a2a5956093?w=100&q=80', duration: '05:02', category: 'Pop', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 'a5', name: 'Cyberpunk Synthwave', thumbnail: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=100&q=80', duration: '05:53', category: 'Electronic', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 'a6', name: 'Acoustic Folk', thumbnail: 'https://images.unsplash.com/photo-1460036521480-ff49c08c2781?w=100&q=80', duration: '06:08', category: 'Acoustic', author: 'SoundHelix', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
];

export const soundEffects: Asset[] = [
  { id: 's1', name: 'Slide Whistle', thumbnail: '💨', duration: '00:02', category: 'Transitions', url: 'https://actions.google.com/sounds/v1/cartoon/slide_whistle.ogg' },
  { id: 's2', name: 'Funny Boing', thumbnail: '🤡', duration: '00:01', category: 'Funny', url: 'https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg' },
  { id: 's3', name: 'Alien Breath', thumbnail: '👽', duration: '00:05', category: 'Cinematic', url: 'https://actions.google.com/sounds/v1/science_fiction/alien_breath.ogg' },
  { id: 's4', name: 'Mouse Click', thumbnail: '🖱️', duration: '00:01', category: 'UI', url: 'https://actions.google.com/sounds/v1/ui/mouse_click.ogg' },
  { id: 's5', name: 'Explosion', thumbnail: '💥', duration: '00:03', category: 'Action', url: 'https://actions.google.com/sounds/v1/weapons/explosion_large.ogg' },
  { id: 's6', name: 'Magic Chime', thumbnail: '✨', duration: '00:02', category: 'Magic', url: 'https://actions.google.com/sounds/v1/science_fiction/magic_chime.ogg' },
  { id: 's7', name: 'Heartbeat', thumbnail: '❤️', duration: '00:10', category: 'Horror', url: 'https://actions.google.com/sounds/v1/human_voices/human_heartbeat.ogg' },
  { id: 's8', name: 'Camera Shutter', thumbnail: '📸', duration: '00:01', category: 'Foley', url: 'https://actions.google.com/sounds/v1/foley/camera_shutter.ogg' },
];
