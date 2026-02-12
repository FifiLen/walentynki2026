import React, { useState } from 'react';

interface FolderProps {
  color?: string;
  size?: number;
  items?: React.ReactNode[];
  className?: string;
  // Maintaining my existing props for interaction to not break Desktop.tsx logic
  name?: string; 
  type?: "folder" | "file";
  onOpen?: () => void;
  isSelected?: boolean;
  onSelect?: (e: React.MouseEvent) => void;
}

const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;
  if (color.length === 3) {
    color = color
      .split('')
      .map(c => c + c)
      .join('');
  }
  const num = parseInt(color, 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

const MAX_ITEMS = 4;

const Folder: React.FC<FolderProps> = ({ 
  color = '#722f37', // Defaulting to Valentine Burgundy
  size = 1, 
  items = [], 
  className = '',
  name,
  type = "folder",
  onOpen,
  isSelected,
  onSelect
}) => {
  const papers = items.slice(0, MAX_ITEMS);
  while (papers.length < MAX_ITEMS) {
    papers.push(null);
  }

  const [open, setOpen] = useState(false);
  const [paperOffsets, setPaperOffsets] = useState<{ x: number; y: number }[]>(
    Array.from({ length: MAX_ITEMS }, () => ({ x: 0, y: 0 }))
  );

  const folderBackColor = darkenColor(color, 0.08);
  const paper1 = darkenColor('#ffffff', 0.15);
  const paper2 = darkenColor('#ffffff', 0.1);
  const paper3 = darkenColor('#ffffff', 0.05);
  const paper4 = '#ffffff';

  const handleClick = (e: React.MouseEvent) => {
    // preserving existing selection logic
    if (onSelect) onSelect(e);
    
    // Toggle internal open state for animation
    setOpen(prev => !prev);
    if (open) {
      setPaperOffsets(Array.from({ length: MAX_ITEMS }, () => ({ x: 0, y: 0 })));
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (onOpen) onOpen();
  }

  const handlePaperMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, index: number) => {
    if (!open) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offsetX = (e.clientX - centerX) * 0.15;
    const offsetY = (e.clientY - centerY) * 0.15;
    setPaperOffsets(prev => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: offsetX, y: offsetY };
      return newOffsets;
    });
  };

  const handlePaperMouseLeave = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, index: number) => {
    setPaperOffsets(prev => {
      const newOffsets = [...prev];
      newOffsets[index] = { x: 0, y: 0 };
      return newOffsets;
    });
  };

  const folderStyle: React.CSSProperties = {
    '--folder-color': color,
    '--folder-back-color': folderBackColor,
    '--paper-1': paper1,
    '--paper-2': paper2,
    '--paper-3': paper3,
    '--paper-4': paper4
  } as React.CSSProperties;

  const scaleStyle = { transform: `scale(${size})` };

  const getOpenTransform = (index: number) => {
    if (index === 0) return 'translate(-120%, -70%) rotate(-15deg)';
    if (index === 1) return 'translate(20%, -70%) rotate(15deg)';
    if (index === 2) return 'translate(-100%, -100%) rotate(-5deg)';
    if (index === 3) return 'translate(0%, -100%) rotate(5deg)';
    return '';
  };

  if (type === "file") {
       // Keeping simple file render for files, or should we wrap files in a folder too? 
       // User asked for "Folder component", implying specifically the folder visual.
       // I'll keep the text file as a simple icon for now to differentiate, or maybe use this Folder component but with different color/style?
       // Let's stick to the previous file icon for "List do Ciebie.txt" to distinguish it, 
       // OR use the Folder component for everything. 
       // Given the "files only" on desktop, maybe "List do Ciebie" is a file, not a folder.
       // I will return the previous simple file JSX for type="file" to avoid confusion, 
       // matching the prop signature.
       return (
        <button
          onClick={onSelect}
          onDoubleClick={onOpen}
          className={`
            flex flex-col items-center gap-1 p-2 rounded transition-colors group w-24 focus:outline-none relative
            ${isSelected ? "bg-white/20 ring-1 ring-white/30" : "hover:bg-white/5"}
          `}
        >
             <div className="relative w-14 h-14 flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-12 h-12 text-gray-100 fill-white/90 drop-shadow-md">
                    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                 </svg>
             </div>
             <span 
                className={`
                  text-xs font-medium text-center break-words w-full px-1 py-0.5 rounded leading-tight select-none
                  ${isSelected ? "text-white bg-blue-600/80" : "text-white drop-shadow-md shadow-black/50"}
                `}
                style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
              >
                {name}
              </span>
        </button>
       );
  }

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
        <div style={scaleStyle} className="relative z-10" >
        <div
            className={`group relative transition-all duration-200 ease-in cursor-pointer ${
            !open ? 'hover:-translate-y-2' : ''
            }`}
            style={{
            ...folderStyle,
            transform: open ? 'translateY(-8px)' : undefined
            }}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
        >
            <div
            className="relative w-[100px] h-[80px] rounded-tl-0 rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
            style={{ backgroundColor: folderBackColor }}
            >
            <span
                className="absolute z-0 bottom-[98%] left-0 w-[30px] h-[10px] rounded-tl-[5px] rounded-tr-[5px] rounded-bl-0 rounded-br-0"
                style={{ backgroundColor: folderBackColor }}
            ></span>
            {papers.map((item, i) => {
                let sizeClasses = '';
                if (i === 0) sizeClasses = 'w-[60%] h-[80%]';
                if (i === 1) sizeClasses = 'w-[70%] h-[80%]';
                if (i === 2) sizeClasses = 'w-[80%] h-[80%]';
                if (i === 3) sizeClasses = 'w-[90%] h-[80%]';

                const offset = paperOffsets[i] || { x: 0, y: 0 };
                const transformStyle = open
                ? `${getOpenTransform(i)} translate(${offset.x}px, ${offset.y}px)`
                : undefined;

                return (
                <div
                    key={i}
                    onMouseMove={e => handlePaperMouseMove(e, i)}
                    onMouseLeave={e => handlePaperMouseLeave(e, i)}
                    className={`absolute z-20 bottom-[10%] left-1/2 transition-all duration-300 ease-in-out ${
                    !open ? 'transform -translate-x-1/2 translate-y-[10%] group-hover:translate-y-0' : 'hover:scale-110'
                    } ${sizeClasses}`}
                    style={{
                    ...(!open ? {} : { transform: transformStyle }),
                    backgroundColor: i === 0 ? paper1 : i === 1 ? paper2 : i === 2 ? paper3 : paper4,
                    borderRadius: '10px'
                    }}
                >
                    {item}
                </div>
                );
            })}
            <div
                className={`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out ${
                !open ? 'group-hover:[transform:skew(15deg)_scaleY(0.6)]' : ''
                }`}
                style={{
                backgroundColor: color,
                borderRadius: '5px 10px 10px 10px',
                ...(open && { transform: 'skew(15deg) scaleY(0.6)' })
                }}
            ></div>
            <div
                className={`absolute z-30 w-full h-full origin-bottom transition-all duration-300 ease-in-out ${
                !open ? 'group-hover:[transform:skew(-15deg)_scaleY(0.6)]' : ''
                }`}
                style={{
                backgroundColor: color,
                borderRadius: '5px 10px 10px 10px',
                ...(open && { transform: 'skew(-15deg) scaleY(0.6)' })
                }}
            ></div>
            </div>
        </div>
        </div>
        
        {/* Helper text for the folder name */}
        <span 
            className={`
            text-xs font-medium text-center break-words px-1 py-0.5 rounded leading-tight select-none mt-[-10px] w-28
            ${isSelected ? "text-white bg-blue-600/80" : "text-white drop-shadow-md shadow-black/50"}
            `}
            style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
            onClick={(e) => { e.stopPropagation(); if (onSelect) onSelect(e); }}
        >
            {name}
        </span>
    </div>
  );
};

export default Folder;
