"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Folder from "./Folder";
import Window from "./Window";
import MenuBar from "./MenuBar";
import BatteryWidget from "./BatteryWidget";
import { AppleFolderIcon } from "./AppleIcons";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import LetterContent from "./LetterContent";

const SPOTIFY_TRACK_URI = "spotify:track:2qpacEyFxmbxCpIEqZkqvC";

export default function Desktop() {
  const [openWindows, setOpenWindows] = useState<string[]>([]);
  const [activeWindow, setActiveWindow] = useState<string | null>(null);
  const [minimizedWindows, setMinimizedWindows] = useState<string[]>([]);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [wallpaperConfirmed, setWallpaperConfirmed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isLocked, setIsLocked] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const spotifyControllerRef = useRef<any>(null);
  const spotifyContainerRef = useRef<HTMLDivElement>(null);
  const pendingPlayRef = useRef(false);
  

  const handleOpen = (id: string) => {
    if (!openWindows.includes(id)) {
      setOpenWindows([...openWindows, id]);
    }
    setMinimizedWindows(minimizedWindows.filter((w) => w !== id));
    setActiveWindow(id);
    setSelectedIcon(null);
  };

  const handleClose = (id: string) => {
    setOpenWindows(openWindows.filter((w) => w !== id));
    if (activeWindow === id) setActiveWindow(null);
  };

  const handleMinimize = (id: string) => {
    setMinimizedWindows([...minimizedWindows, id]);
    setActiveWindow(null);
  };

  const handleFocus = (id: string) => {
    setActiveWindow(id);
    setMinimizedWindows(minimizedWindows.filter((w) => w !== id));
  };

  const handleValentineConfirm = () => {
    handleClose("letter");
    setWallpaperConfirmed(true);
  };

  const handleLogin = useCallback(() => {
    setHasInteracted(true);
    setIsLocked(false);
    // Try to play immediately if controller is ready
    if (spotifyControllerRef.current) {
      spotifyControllerRef.current.play();
    } else {
      pendingPlayRef.current = true;
    }
  }, []);

  // Load Spotify IFrame API
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).onSpotifyIframeApiReady = (IFrameAPI: any) => {
      if (!spotifyContainerRef.current) return;
      const options = {
        uri: SPOTIFY_TRACK_URI,
        theme: 0,
        height: 152,
        width: '100%',
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      IFrameAPI.createController(spotifyContainerRef.current, options, (controller: any) => {
        spotifyControllerRef.current = controller;
        // If user already clicked login before API was ready
        if (pendingPlayRef.current) {
          controller.play();
          pendingPlayRef.current = false;
        }
      });
    };

    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-black select-none font-sans"
      onClick={() => {
        setSelectedIcon(null);
        setActiveWindow(null);
      }}
    >
      {/* Background Wallpaper */}
      <div className="absolute inset-0 z-0">
        {wallpaperConfirmed ? (
          // "She said YES!!?" wallpaper
          <div className="w-full h-full bg-[#111] flex items-center justify-center relative overflow-hidden">
            {/* Floating hearts */}
            {[...Array(12)].map((_, i) => (
              <span
                key={i}
                className="absolute text-[#be123c] animate-pulse select-none"
                style={{
                  fontSize: `${20 + Math.random() * 40}px`,
                  left: `${5 + (i * 8)}%`,
                  top: `${10 + Math.random() * 70}%`,
                  opacity: 0.15 + Math.random() * 0.2,
                  animationDelay: `${i * 0.3}s`,
                  transform: `rotate(${-15 + Math.random() * 30}deg)`,
                }}
              >
                ♥
              </span>
            ))}
            <div className="text-center z-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[#be123c] mb-4">System Confirmed</p>
              <h1 className="text-[12vw] sm:text-[8vw] font-black text-white uppercase leading-[0.85] tracking-tighter">
                She said
              </h1>
              <h1 className="text-[18vw] sm:text-[12vw] font-black text-[#be123c] uppercase leading-[0.85] tracking-tighter">
                YES!!?
              </h1>
              <p className="font-serif italic text-white/40 text-lg mt-6">( obviously )</p>
            </div>
          </div>
        ) : (
          <Image
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2834&auto=format&fit=crop"
            alt="Wallpaper"
            fill
            className="object-cover"
            priority
          />
        )}
      </div>

      <div className="absolute top-0 left-0 right-0 z-50">
        <MenuBar />
        {/* Pasek statusu muzyki w menu barze */}
        <div className="absolute top-[7px] right-32 flex items-center gap-2 px-2 py-0.5 rounded bg-white/10 backdrop-blur-sm border border-white/5 pointer-events-none">
          <div className={`w-1 h-1 rounded-full ${hasInteracted ? 'bg-green-400 animate-pulse' : 'bg-white/20'}`} />
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">
            Audio: {hasInteracted ? 'Streaming' : 'Standby'}
          </span>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-10 w-fit">
        <BatteryWidget />
      </div>

      {/* Desktop Icons - Left Sidebar */}
      <div className="relative z-10 pt-12 pl-4 pb-4 grid grid-flow-row auto-rows-[min-content] gap-8 w-fit h-full content-start justify-items-center">
        <Folder
          name="YOU_SHOULD_OPEN_THIS_ONE.love"
          type="file"
          isSelected={selectedIcon === "letter"}
          onSelect={(e) => { e.stopPropagation(); setSelectedIcon("letter"); }}
          onOpen={() => handleOpen("letter")}
        />
      </div>

      {/* Desktop Icons - Top Right Sidebar */}
      <div className="absolute top-12 right-4 z-10 flex flex-col gap-8 items-center w-24">
        {[
          { id: "love1", name: "Kocham Cię" },
          { id: "love2", name: "Maleńka" }
        ].map(folder => (
          <button
            key={folder.id}
            onClick={(e) => { e.stopPropagation(); setSelectedIcon(folder.id); }}
            className={`flex flex-col items-center gap-1 p-2 rounded transition-colors group w-24 focus:outline-none relative ${
              selectedIcon === folder.id ? "bg-white/20 ring-1 ring-white/30" : "hover:bg-white/5"
            }`}
          >
            <div className="relative w-14 h-14 flex items-center justify-center">
              <AppleFolderIcon className="w-14 h-14 text-blue-500/90 drop-shadow-md" />
            </div>
            <span className={`text-xs font-medium text-center break-words w-full px-1 py-0.5 rounded leading-tight ${
              selectedIcon === folder.id ? "text-white bg-blue-600/80" : "text-white drop-shadow-md shadow-black/50"
            }`} style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>
              {folder.name}
            </span>
          </button>
        ))}
      </div>
        
      {/* Right Corner Widgets */}
      <div className="absolute bottom-6 right-6 w-80 z-0 flex flex-col gap-4 items-start" onClick={(e) => e.stopPropagation()}>
        <Folder
          name="goofy couple foteczki"
          type="folder"
          color="#722f37"
          isSelected={selectedIcon === "photos"}
          onSelect={(e) => { e.stopPropagation(); setSelectedIcon("photos"); }}
          onOpen={() => handleOpen("photos")}
          items={[
            <div key="1" className="w-full h-full bg-white p-0.5 shadow-sm rounded-sm overflow-hidden flex items-center justify-center cursor-pointer hover:brightness-110 transition-all">
              <Image src="/photos/couple1.jpg" alt="us" width={200} height={200} className="object-cover w-full h-full rounded-[1px]" />
            </div>,
            <div key="2" className="w-full h-full bg-white p-0.5 shadow-sm rounded-sm overflow-hidden flex items-center justify-center cursor-pointer hover:brightness-110 transition-all">
              <Image src="/photos/couple2.jpg" alt="us" width={200} height={200} className="object-cover w-full h-full rounded-[1px]" />
            </div>,
            <div key="3" className="w-full h-full bg-white p-0.5 shadow-sm rounded-sm overflow-hidden flex items-center justify-center cursor-pointer hover:brightness-110 transition-all">
              <Image src="/photos/couple3.jpg" alt="us" width={200} height={200} className="object-cover w-full h-full rounded-[1px]" />
            </div>,
            <div key="4" className="w-full h-full bg-white p-0.5 shadow-sm rounded-sm overflow-hidden flex items-center justify-center cursor-pointer hover:brightness-110 transition-all">
              <Image src="/photos/couple4.jpg" alt="us" width={200} height={200} className="object-cover w-full h-full rounded-[1px]" />
            </div>
          ]}
        />

        <div className="w-full rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/20 bg-black/20 backdrop-blur-xl">
          <div 
            ref={spotifyContainerRef}
            style={{ borderRadius: "16px", minHeight: 152 }}
          />
        </div>
      </div>

      {/* Windows Layer */}
      <AnimatePresence>
        {openWindows.map((id) => {
          if (minimizedWindows.includes(id)) return null;

          return (
            <Window
              key={id}
              id={id}
              title={id === "letter" ? "FOR_YOU.px" : "goofy couple foteczki"}
              isActive={activeWindow === id}
              onClose={() => handleClose(id)}
              onMinimize={() => handleMinimize(id)}
              onFocus={() => handleFocus(id)}
              className={id === "letter" ? "!w-full !h-full !max-w-none !max-h-none !top-0 !left-0 !rounded-none border-0" : ""}
            >
              {id === "letter" ? (
                <LetterContent onConfirm={handleValentineConfirm} />
              ) : (
                <div className="grid grid-cols-2 gap-3 p-4 bg-[#1a1a1a] h-full overflow-auto">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="aspect-square bg-[#222] rounded-lg relative overflow-hidden group cursor-pointer">
                        <Image src={`/photos/couple${i}.jpg`} alt={`Us ${i}`} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                     </div>
                   ))}
                </div>
              )}
            </Window>
          );
        })}
      </AnimatePresence>

      {/* === macOS LOCK SCREEN === */}
      <AnimatePresence>
        {isLocked && (
          <motion.div 
            className="absolute inset-0 z-[100] flex flex-col items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Blurred wallpaper behind */}
            <div className="absolute inset-0 z-0">
              <Image
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2834&auto=format&fit=crop"
                alt="Wallpaper"
                fill
                className="object-cover blur-2xl scale-110 brightness-50"
                priority
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-5">
              
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#be123c] to-[#9f1232] flex items-center justify-center shadow-2xl shadow-[#be123c]/30 ring-2 ring-white/20">
                <img src="/photos/login.JPG" alt="" className="object-cover w-full h-full rounded-full" />
              </div>

              {/* Name */}
              <h2 className="text-white text-xl font-medium tracking-wide">
                Julcia 💋
              </h2>

              {/* Login button */}
              <button 
                onClick={(e) => { e.stopPropagation(); handleLogin(); }}
                className="mt-2 px-8 py-2.5 bg-white/15 backdrop-blur-md text-white text-sm font-medium rounded-full border border-white/25 hover:bg-white/25 transition-all duration-300 active:scale-95 shadow-lg"
              >
                Log In
              </button>

          
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}