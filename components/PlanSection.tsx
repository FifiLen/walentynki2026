import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PosterSectionProps {
  index: string;
  title: string;
  subtitle: string;
  desc: string;
  editorialSrc: string;
  personalSrc?: string;
  theme: 'black' | 'red' | 'white';
}

const PosterSection = ({ index, title, subtitle, desc, editorialSrc, personalSrc, theme }: PosterSectionProps) => {
  
  // Konfiguracja kolorów w zależności od tematu
  const themes = {
    black: { bg: "bg-[#111]", text: "text-[#e8e8e5]", accent: "text-[#be123c]", posterBg: "bg-[#222]" },
    red:   { bg: "bg-[#be123c]", text: "text-[#e8e8e5]", accent: "text-[#111]", posterBg: "bg-[#9f1232]" },
    white: { bg: "bg-[#e8e8e5]", text: "text-[#111]", accent: "text-[#be123c]", posterBg: "bg-[#d4d4d2]" },
  };
  const t = themes[theme];

  // Each card sticks a bit lower so they peek out
  const topOffset = parseInt(index) * 24; // 24px, 48px, 72px

  return (
    <div 
      className={`sticky w-full min-h-screen ${t.bg} ${t.text} flex flex-col justify-between overflow-hidden py-12 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.4)]`}
      style={{ top: `${topOffset}px` }}
    >
      
      {/* 1. GÓRA: OPIS I NUMER */}
      <div className="w-full px-6 sm:px-12 flex flex-col sm:flex-row justify-between items-start z-10">
         
         {/* Kółko z numerem (jak w inspiracji) */}
         <div className={`w-12 h-12 rounded-full border border-current flex items-center justify-center mb-6 sm:mb-0`}>
            <span className="font-mono text-sm">{index}</span>
         </div>

         {/* Opis Tekstowy */}
         <div className="max-w-md sm:text-right">
            <h3 className="font-serif italic text-2xl mb-4">{subtitle}</h3>
            <p className="font-mono text-xs uppercase tracking-widest leading-relaxed opacity-80">
              {desc}
            </p>
            
            {/* Link "Learn more" stylizowany na przycisk techniczny */}
            {/* <div className="mt-6 inline-flex items-center gap-2 border-b border-current pb-1 cursor-pointer group">
               <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Protocol Details</span>
               <span className="group-hover:translate-x-1 transition-transform">↗</span>
            </div> */}
         </div>
      </div>


      {/* 2. ŚRODEK: PLAKAT (ZDJĘCIE) */}
      {/* To jest klucz designu z Twoich screenów. Zdjęcie wygląda jak fizyczny obiekt. */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] sm:w-[30vw] aspect-[3/4] z-0">
          
          {/* Cień pod plakatem (daje głębię) */}
          <div className="absolute top-4 left-4 w-full h-full bg-black/30 blur-xl transform rotate-3" />

          {/* Główny Plakat (Editorial) */}
          <div className="relative w-full h-full rotate-3 transition-transform duration-700 hover:rotate-0 group">
              <div className={`relative w-full h-full overflow-hidden ${t.posterBg} shadow-2xl`}>
                 <Image 
                    src={editorialSrc} 
                    alt="Poster" 
                    fill 
                    className="object-cover grayscale contrast-125 mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-[2s]" 
                 />
                 {/* Tekstura papieru (szum) na zdjęciu */}
                 <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none mix-blend-overlay" />
              </div>

              {/* TWOJE ZDJĘCIE - "WLEPKA" / "STICKER" */}
              {/* Przyklejone do plakatu, jak na moodboardzie */}
              {/* {personalSrc && (
                 <div className="absolute -bottom-8 -right-8 w-24 sm:w-32 aspect-square border-4 border-white shadow-lg transform -rotate-6 z-20">
                    <Image 
                       src={personalSrc} 
                       alt="Us" 
                       fill 
                       className="object-cover" 
                    />
                 </div>
              )} */}

              {/* Techniczny detale na plakacie */}
              <div className="absolute top-4 left-4 mix-blend-difference text-white/50 font-mono text-[8px] uppercase tracking-widest">
                  FIG. 0{index}
              </div>
          </div>
      </div>


      {/* 3. DÓŁ: GIGANTYCZNY TYTUŁ */}
      {/* Wychodzi poza ekran, jak w inspiracji */}
      <div className="relative z-10 w-full overflow-hidden leading-none mt-auto">
         <h2 className="poster-title text-[22vw] font-black uppercase tracking-tighter text-center translate-y-[15%]">
            {title}
         </h2>
      </div>

    </div>
  );
};

export default function PosterPlan({ onConfirm }: { onConfirm?: () => void }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax dla tytułów przy scrollu
      gsap.utils.toArray('.poster-title').forEach((title: any) => {
        gsap.to(title, {
          y: "-5%",
          ease: "none",
          scrollTrigger: {
            trigger: title.closest('.sticky'),
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-[#e8e8e5]">

      {/* POSTER 0: INTRO */}
      <div className="sticky min-h-screen bg-[#e8e8e5] text-[#111] flex flex-col items-center justify-center relative overflow-hidden" style={{ top: '0px' }}>
          
          {/* Scanlines */}
          <div 
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)' }}
          />

          {/* Shadow na górze */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#e8e8e5] to-transparent z-20 pointer-events-none" />

          {/* Technical info */}
          <div className="absolute top-6 left-6 z-20 font-mono text-[9px] uppercase tracking-[0.3em] opacity-40">
            Sequence_02
          </div>
          <div className="absolute top-6 right-6 z-20 font-mono text-[9px] uppercase tracking-[0.3em] opacity-40">
            14.02.2026
          </div>

          {/* Główny tekst */}
          <div className="z-10 text-center max-w-3xl px-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-50 mb-8">
                  The Itinerary
              </p>
              <h2 className="text-[8vw] sm:text-[5vw] font-serif italic leading-[1.1] tracking-tight">
                  So... The plan for our<br/>Valentine&apos;s Day is...
              </h2>
              <div className="mt-8 flex items-center justify-center gap-2 opacity-40">
                  <span className="w-1.5 h-1.5 bg-[#be123c] rounded-full" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em]">scroll to reveal</span>
              </div>
          </div>

          {/* Bottom decorative */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
              <div className="w-[1px] h-12 bg-[#111] opacity-20 animate-pulse" />
          </div>
      </div>
      
      {/* 1. SUSHI (CZARNY) - Jak na screenie z "DESIGN" */}
      <PosterSection 
         index="1"
         theme="black"
         title="SUSHI"
         subtitle="Omakase & Silence"
         desc="W ostatnim czasie bardzo polubiliśmy robienie sushi, dlatego pomyślałem, że to idealny pomysł na rozpoczęcie naszego wieczoru. Tak, wiem, że to twój pomysł ale kradne jak swój :P"
         editorialSrc="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
         personalSrc="https://images.unsplash.com/photo-1512413316925-fd5b93f00119?q=80&w=2531&auto=format&fit=crop"
      />

      {/* 2. WINO (CZERWONY) - Przełamanie kolorem */}
      <PosterSection 
         index="2"
         theme="red"
         title="WINE"
         subtitle="Burgundy & Vibes"
         desc="Wiem, że zazwyczaj nie pijesz, ale tego dnia mam nadzieję, że się skusisz na lampkę dobrego wina - dla klimatu :)"
         editorialSrc="https://images.unsplash.com/photo-1586800687177-069ba4e4f5c4?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
         personalSrc="https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=2574&auto=format&fit=crop"
      />

      {/* 3. ART (BIAŁY/SZARY) - Jak na screenie ze "STRATEGY" */}
      <PosterSection 
         index="3"
         theme="white"
         title="CREATE"
         subtitle="Canvas & Messy Hands"
         desc="Wiem, że mamy może i książkę do pomalowania (dawno już tego nie robiliśmy - mam nadzieję, że jeszcze do niej wrócimy), ale pomyślałem, że to idealny pomysł aby odkuć się na marnym portrecie jaki zapodałem. Mam nadzieję, że się będziemy dobrze bawić :)"
         editorialSrc="https://images.unsplash.com/photo-1688902105043-baaa8b5c5e85?q=80&w=1356&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
         personalSrc="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2670&auto=format&fit=crop"
      />

      {/* PRE-FINAL BRIDGE */}
      <div className="sticky min-h-screen bg-[#e8e8e5] text-[#111] flex flex-col items-center justify-center relative overflow-hidden" style={{ top: '96px' }}>
          
          {/* Scanlines */}
          <div 
            className="absolute inset-0 z-10 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)' }}
          />

          {/* Shadow na górze */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/20 to-transparent z-20 pointer-events-none" />

          {/* Technical info */}
          <div className="absolute top-6 left-6 z-20 font-mono text-[9px] uppercase tracking-[0.3em] opacity-40">
            Sequence_Final_Prep
          </div>

          {/* Główny tekst */}
          <div className="z-10 text-center max-w-4xl px-6">
              <h2 className="text-[7vw] sm:text-[4vw] font-serif italic leading-[1.2] tracking-tight">
                  Maybe I haven&apos;t convinced you...<br/>
                  I&apos;m still not sure...<br/>
                  I have to ask...
              </h2>
              <div className="mt-12 flex items-center justify-center gap-2 opacity-40">
                  <span className="w-1.5 h-1.5 bg-[#be123c] rounded-full animate-pulse" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em]">final sequence initiates</span>
              </div>
          </div>
      </div>

      {/* FINAL QUESTION - HERO STYLE */}
      <div className="sticky min-h-screen bg-[#111] text-[#e8e8e5] relative overflow-hidden" style={{ top: '120px' }}>
          
          {/* Scanlines (jak w Hero) */}
          <div 
            className="absolute inset-0 z-50 pointer-events-none opacity-[0.04]"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #fff 1px, #fff 2px)' }}
          />

          {/* Shadow na górze (jak inne karty) */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-40 pointer-events-none" />

          {/* TOP UI - Technical Info */}
          <div className="absolute top-6 left-6 z-40 flex flex-col text-[9px] sm:text-[10px] font-mono tracking-widest uppercase leading-tight text-white/40">
            <span>Sequence_Final</span>
            <span>Status: Awaiting Response</span>
            <span>Priority: Critical</span>
          </div>
          <div className="absolute top-6 right-6 z-40 text-right text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-white/40">
            <span>14.02.2026</span>
          </div>

          {/* === ARTIFACT 1 - Lewy górny === */}
          <div className="absolute top-[15%] left-[6%] z-5 w-28 sm:w-40 aspect-[3/4] rotate-[-6deg] opacity-60 hover:opacity-100 hover:rotate-0 transition-all duration-500 ease-out origin-bottom-left group cursor-pointer">
             <div className="relative w-full h-full shadow-xl">
                 <Image
                     src="/photos/couple1.jpg"
                     alt="Us"
                     fill
                     className="object-cover"
                 />
             </div>
             <span className="absolute bottom-2 left-2 text-[8px] font-mono text-white font-bold drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">REF_FINAL_A</span>
          </div>

          {/* === ARTIFACT 2 - Prawy === */}
          <div className="absolute top-[40%] right-[4%] z-5 w-32 sm:w-44 aspect-square group cursor-pointer">
              <div className="absolute top-1 left-1 w-full h-full bg-[#be123c]/30 z-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              <div className="relative w-full h-full border border-white/10 z-10 bg-[#222] overflow-hidden">
                <Image
                    src="/photos/couple2.jpg"
                    alt="Us"
                    fill
                    className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-[#be123c] mix-blend-overlay transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
              </div>
          </div>

          {/* === ARTIFACT 3 - Dół lewy === */}
          <div className="absolute bottom-[18%] left-[12%] z-5 w-24 sm:w-36 h-20 sm:h-28 rotate-[3deg] opacity-50 hover:opacity-100 hover:rotate-0 transition-all duration-500 group cursor-pointer">
              <div className="relative w-full h-full shadow-lg overflow-hidden">
                <Image
                    src="/photos/couple3.jpg"
                    alt="Us"
                    fill
                    className="object-cover group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <span className="absolute bottom-1 right-2 text-[7px] font-mono text-white/60 opacity-0 group-hover:opacity-100 transition-opacity">FIG_003</span>
          </div>

          {/* === CENTER - MAIN IMAGE (duży, jak w Hero) === */}
          <div className="absolute inset-0 flex items-center justify-center z-10 p-16">
            <div className="relative w-full max-w-md aspect-[4/5] sm:aspect-square overflow-hidden">
                <Image 
                    src="/photos/couple4.jpg" 
                    alt="Question"
                    fill
                    className="object-cover grayscale contrast-125 mix-blend-multiply opacity-30"
                    priority
                />
            </div>
          </div>

          {/* === "YES" ghost text w tle === */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] pointer-events-none select-none">
              <span className="text-[40vw] font-black text-white/[0.02] leading-none">YES</span>
          </div>

          {/* === WARSTWA TYPOGRAFII (mix-blend-difference, jak Hero) === */}
          <div className="absolute inset-0 flex flex-col justify-center z-30 pointer-events-none mix-blend-difference text-white p-4 sm:p-12">
            
            {/* Tech intro */}
            <div className="w-full flex justify-end mb-6 sm:mb-0">
              <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-right opacity-60 leading-relaxed max-w-[220px]">
                   System requires <br/> your confirmation to proceed
              </p>
            </div>

            {/* TYPOGRAFIA ASYMETRYCZNA */}
            <div className="flex flex-col w-full h-[60%] justify-center relative">
                
                {/* Linia 1: WILL YOU BE */}
                <div className="overflow-hidden w-full flex justify-start -ml-4 sm:-ml-12 z-10">
                    <h2 className="poster-title text-[14vw] sm:text-[12vw] font-black tracking-tighter uppercase leading-[0.85] whitespace-nowrap">
                        Will You Be
                    </h2>
                </div>
                
                {/* Linia 2: my Valentine? — przesunięta w prawo */}
                <div className="w-full flex justify-end mt-2 sm:mt-6 -mr-4 sm:-mr-12 z-10 gap-3 sm:gap-6 items-baseline">
                    <div className="overflow-hidden">
                        <h2 className="poster-title text-[11vw] sm:text-[9vw] pb-6 font-serif italic font-light lowercase leading-[0.85] whitespace-nowrap">
                            my
                        </h2>
                    </div>
                    <div className="overflow-hidden">
                        <h2 className="poster-title text-[11vw] sm:text-[9vw] font-serif italic font-light lowercase leading-[0.85] whitespace-nowrap">
                            Valentine?
                        </h2>
                    </div>
                </div>
            </div>

          </div>

          {/* === "love." accent (jak w Hero) === */}
          <div className="absolute bottom-[28%] sm:bottom-[25%] left-[50%] sm:left-[15%] -translate-x-1/2 z-40 text-center pointer-events-none">
              <span className="text-[10vw] sm:text-[8vw] font-serif italic tracking-tighter pb-6 text-[#be123c] mix-blend-normal opacity-80 leading-none">
                  please.
              </span>
          </div>

          {/* BOTTOM UI — dwa przyciski */}
          <div className="absolute bottom-8 left-0 right-0 z-40 flex flex-col items-center gap-4 pointer-events-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={onConfirm} className="px-10 py-4 bg-[#be123c] text-white font-mono uppercase tracking-[0.2em] text-[10px] hover:bg-white hover:text-[#111] transition-all duration-300 shadow-lg shadow-[#be123c]/20">
                      Yes, Confirm
                  </button>
                  <button onClick={onConfirm} className="px-10 py-4 border border-white/20 text-white/70 font-mono uppercase tracking-[0.2em] text-[10px] hover:bg-[#be123c] hover:text-white hover:border-[#be123c] transition-all duration-300">
                      Also Yes
                  </button>
              </div>
              <span className="text-[8px] font-mono uppercase tracking-[0.3em] text-white/30 mt-2">
                  [ No option available ]
              </span>
          </div>

          {/* Bottom left info */}
          <div className="absolute bottom-6 left-6 z-40 text-[9px] font-mono uppercase tracking-widest text-white/30">
            <span className="text-[#be123c] font-bold">♥</span>
            <span className="mx-2">—</span>
            <span>End of Protocol</span>
          </div>

      </div>

    </div>
  );
}