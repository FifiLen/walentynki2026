import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

import PlanSection from './PlanSection';

function HeroSection() {
  const containerRef = useRef(null);
  const introTextRef = useRef(null);
  const loveTextRef = useRef(null); 
  
  const mainImageWrapperRef = useRef(null);
  const mainImageRef = useRef(null);
  
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  
  const text1Ref = useRef(null); // YOU DEFINE
  const myRef = useRef(null);    // my
  const contextRef = useRef(null); // context

  const artifact1Ref = useRef(null);
  const artifact2Ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // 1. Setup - ukrywamy elementy do wjazdu
      gsap.set([text1Ref.current, myRef.current, contextRef.current], { y: "105%" }); 
      gsap.set(mainImageWrapperRef.current, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(mainImageRef.current, { scale: 1.5 });
      gsap.set([artifact1Ref.current, artifact2Ref.current, ".ui-element"], { autoAlpha: 0 });
      gsap.set([introTextRef.current, loveTextRef.current], { autoAlpha: 0, y: 20 });

      // 2. Sekwencja Animacji
      tl
        // KROK 1: INTRO + LOVE (Start)
        .to([introTextRef.current, loveTextRef.current], {
          autoAlpha: 1,
          y: 0,
          duration: 1.5,
          stagger: 0.2,
          ease: "power2.out"
        })
        // KROK 2: Main Image
        .to(mainImageWrapperRef.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.8,
          ease: "expo.inOut",
          delay: 0.2
        })
        .to(mainImageRef.current, {
          scale: 1,
          duration: 2.2,
          ease: "power2.out"
        }, "<")
        // KROK 3: Text Reveal (YOU DEFINE, my, context)
        .to([text1Ref.current, myRef.current, contextRef.current], {
          y: "0%",
          duration: 1.5,
          stagger: 0.1,
          ease: "power3.out"
        }, "-=1.6")
        // KROK 5: Artifacts
        .fromTo(artifact1Ref.current,
          { autoAlpha: 0, x: -30, rotate: -15 },
          { autoAlpha: 1, x: 0, rotate: -4, duration: 0.8 },
          "-=1.0"
        )
        .fromTo(artifact2Ref.current,
          { autoAlpha: 0, x: 30 },
          { autoAlpha: 1, x: 0, duration: 0.8 },
          "<0.1"
        )
        // KROK 6: UI
        .fromTo(".ui-element",
          { opacity: 0, y: 10 },
          { opacity: 0.6, y: 0, duration: 1, stagger: 0.1 },
          "-=0.5"
        );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-screen bg-[#e8e8e5] text-[#111] overflow-hidden relative font-sans selection:bg-[#be123c] selection:text-white perspective-1000">
      
      {/* Scanlines */}
      <div 
        className="absolute inset-0 z-50 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 1px, #000 1px, #000 2px)' }}
      />

      {/* TOP LEFT - Technical Info */}
      <div className="ui-element absolute top-6 left-6 z-40 flex flex-col text-[9px] sm:text-[10px] font-mono tracking-widest uppercase leading-tight opacity-0">
        <span>Archive_2026</span>
        <span>Status: Connected</span>
        <span>Target: My Love</span>
      </div>

      {/* === ARTIFACTS === */}
      <div ref={artifact1Ref} className="absolute top-[18%] left-[8%] z-5 w-32 sm:w-48 aspect-[3/4] rotate-[-4deg] opacity-80 hover:opacity-100 hover:rotate-0 transition-all duration-500 ease-out origin-bottom-left group cursor-pointer">
         <div className="relative w-full h-full shadow-xl transition-all">
             <Image
                 src="https://images.unsplash.com/photo-1609931809112-c21ba30cbcbc?q=80&w=1287&auto=format&fit=crop"
                 alt="Artifact 1"
                 fill
                 className="object-cover"
             />
         </div>
         <span className="absolute bottom-2 left-2 text-[8px] font-mono text-white font-bold drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">REF_001A</span>
      </div>

      <div ref={artifact2Ref} className="absolute top-[45%] right-[5%] z-5 w-60 sm:w-48 h-24 group cursor-pointer">
          <div className="absolute top-1 left-1 w-full h-full bg-[#111] z-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
          <div className="relative w-full h-full border border-[#111] z-10 bg-[#111] overflow-hidden">
            <Image
                src="https://images.unsplash.com/photo-1586707100162-e6b7a182c84a?q=80&w=2670&auto=format&fit=crop"
                alt="Artifact 2"
                fill
                className="object-cover grayscale contrast-150 opacity-60 mix-blend-hard-light group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-[#be123c] mix-blend-overlay transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
          </div>
      </div>

      {/* === CENTER - MAIN IMAGE === */}
      <div className="absolute inset-0 flex items-center justify-center z-10 p-12">
        <div ref={mainImageWrapperRef} className="relative w-full max-w-lg aspect-[4/5] sm:aspect-square group overflow-hidden">
          <div ref={mainImageRef} className="relative w-full h-full">
            <Image 
                src="https://images.unsplash.com/photo-1636886556199-6aa6988c6323?q=80&w=1287&auto=format&fit=crop" 
                alt="Classical Archive"
                fill
                className="object-cover grayscale contrast-125 mix-blend-multiply opacity-80"
                priority
            />
          </div>
        </div>
      </div>

      {/* === LOVE - WARSTWA WIERZCHNIA (CZERWONA) === */}
      {/* Umieszczamy go tak, żeby wpadł wizualnie w lukę w tekście poniżej */}
      {/* bottom-[25%] i left-[40%] to pozycje "na oko" dopasowane do luki */}
      <div ref={loveTextRef} className="absolute bottom-[22%] sm:bottom-[22%] left-[55%] sm:left-[47%] -translate-x-1/2 z-40 text-center pointer-events-none opacity-0">
          <span className="text-[12vw] sm:text-[10vw] font-serif italic tracking-tighter text-[#be123c] mix-blend-multiply opacity-90 leading-none">
              love.
          </span>
      </div>

      {/* === WARSTWA TYPOGRAFII (DIFFERENCE - BIAŁA/CZARNA) === */}
      <div className="absolute inset-0 flex flex-col justify-center z-30 pointer-events-none mix-blend-difference text-white p-4 sm:p-12">
        
        {/* Intro */}
        <div className="w-full flex justify-end mb-8 sm:mb-0">
          <p ref={introTextRef} className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-right opacity-0 leading-relaxed max-w-[200px] mix-blend-difference text-white">
               Nothing makes sense <br/> until you give it a context
          </p>
        </div>

        {/* TYPOGRAFIA */}
        <div className="flex flex-col w-full h-[60%] justify-center relative">
            
            {/* Linia 1: YOU DEFINE */}
            <div ref={line1Ref} className="overflow-hidden w-full flex justify-start -ml-4 sm:-ml-12 z-10 mix-blend-difference text-white">
                <h1 ref={text1Ref} className="text-[15vw] font-black tracking-tighter uppercase leading-[0.8] will-change-transform whitespace-nowrap">
                    You Define
                </h1>
            </div>
            
            {/* Linia 2: my ... context (Z DZIURĄ NA LOVE) */}
            <div ref={line2Ref} className="w-full flex justify-end mt-4 sm:mt-12 -mr-4 sm:-mr-12 z-10 gap-4 sm:gap-8 items-baseline mix-blend-difference text-white">
                
                {/* [my] - lekko odsunięte, żeby zrobić miejsce */}
                <div className="overflow-hidden">
                    <h1 ref={myRef} className="text-[12vw] font-serif tracking-tighter italic font-light lowercase leading-[0.8] will-change-transform whitespace-nowrap text-right ml-[5vw] sm:mr-[25vw] pb-10">
                        my
                    </h1>
                </div>

                {/* [context] - przyklejone do prawej */}
                <div className="overflow-hidden">
                    <h1 ref={contextRef} className="text-[12vw] font-serif tracking-tighter italic font-light lowercase leading-[0.8] will-change-transform whitespace-nowrap text-right">
                        context
                    </h1>
                </div>
            </div>



        </div>

      </div>

      {/* BOTTOM UI */}
      <div className="ui-element absolute bottom-6 left-6 z-40 text-[9px] font-mono uppercase tracking-widest opacity-0">
        <span className="text-[#be123c] opacity-100 font-bold">14/02</span>
        <span className="mx-2">—</span>
        <span>Valentines Day</span>
      </div>

      <div className="ui-element absolute bottom-6 right-6 z-40 opacity-0">
        <div className="flex flex-col items-end group cursor-crosshair">
          <div className="flex items-center gap-2 mb-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
            <span className="w-1.5 h-1.5 bg-[#be123c] rounded-full animate-pulse" />
            <span className="text-[8px] font-mono uppercase tracking-[0.3em]">
              Awaiting Input_
            </span>
          </div>
          <div className="relative">
            <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] group-hover:text-[#be123c] transition-colors duration-500 pb-1">
              naszenajlepszewspomnienia.pl
            </p>
            <div className="absolute bottom-0 right-0 h-[1px] w-full bg-[#111] origin-right transition-transform duration-500 ease-out group-hover:scale-x-0" />
            <div className="absolute bottom-0 left-0 h-[1px] w-full bg-[#be123c] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>
        </div>
      </div>

    </div>
  );
}

export default function LetterContent({ onConfirm }: { onConfirm?: () => void }) {
  return (
    <div className="relative min-h-screen w-full bg-[#e8e8e5] font-sans selection:bg-[#be123c] selection:text-white">
      
      {/* Hero Section (Sticky) */}
      <div className="h-screen w-full sticky top-0 z-10">
         <HeroSection /> 
      </div>

      {/* Plan Section (Scrollable) */}
      <div className="relative z-20">
         <PlanSection onConfirm={onConfirm} />
      </div>

    </div>
  );
}