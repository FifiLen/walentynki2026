import { motion } from "framer-motion";
import { X, Minus } from "lucide-react";

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  isActive: boolean;
  className?: string;
}

export default function Window({ id, title, children, onClose, onMinimize, onFocus, isActive, className = "" }: WindowProps) {
  return (
    <motion.div
      id={id}
      drag
      dragMomentum={false}
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
      transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.8 }}
      className={`
        absolute top-20 left-1/4 w-full flex flex-col
        ${isActive ? "z-50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/20" : "z-10 shadow-xl brightness-95 ring-1 ring-white/10"}
        bg-white/80 backdrop-blur-xl backdrop-saturate-150
        ${className ? className : "max-w-2xl max-h-[70vh]"}
      `}
      onPointerDown={onFocus}
      style={{ x: 0, y: 0 }} // Initial position override if needed
    >
      {/* Title Bar */}
      <div 
        className={`
          h-7 px-3 flex items-center justify-between select-none cursor-default
          ${isActive ? "bg-gray-200/50" : "bg-gray-100/50"}
          border-b border-black/5 rounded-t-lg
        `}
        onPointerDownCapture={onFocus}
      >
        <div className="flex items-center gap-1.5 group">
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] flex items-center justify-center"
          >
             <X className="w-2 h-2 text-black/40 opacity-0 group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] flex items-center justify-center"
          >
             <Minus className="w-2 h-2 text-black/40 opacity-0 group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] flex items-center justify-center"
          >
            {/* Disabled zoom/maximize for now */}
          </button>
        </div>
        
        <span className="absolute left-0 right-0 text-center pointer-events-none text-[13px] font-semibold text-gray-700/80">
          {title}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-0 bg-white/50 relative cursor-auto select-text" onPointerDown={(e) => e.stopPropagation()}>
         <div className="h-full">
            {children}
         </div>
      </div>
    </motion.div>
  );
}

