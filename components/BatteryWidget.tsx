import { MagicMouseIcon, AirPodsIcon, AirPodsCaseIcon } from "./AppleIcons";
import { Heart } from "lucide-react";

interface BatteryItemProps {
  icon: React.ReactNode;
  level: number;
  isCharging?: boolean;
}

function CircularProgress({ level, isCharging }: { level: number; isCharging?: boolean }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (level / 100) * circumference;
  
  // Color based on level
  // If it's 100%, we'll force green if it's the heart or similar
  const color = level === 100 || isCharging ? "#4ADE80" : level < 20 ? "#EF4444" : "#FFFFFF";

  return (
    <div className="relative flex items-center justify-center w-12 h-12">
      {/* Background Circle */}
      <svg className="absolute w-full h-full transform -rotate-90">
        <circle
          cx="24"
          cy="24"
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          className="text-white/20"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          stroke={color}
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      
      {isCharging && (
         <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-3 h-3 text-green-400">⚡️</div>
         </div>
      )}
    </div>
  );
}

function BatteryItem({ icon, level, isCharging }: BatteryItemProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white/10 ring-1 ring-white/5 shadow-inner">
         <CircularProgress level={level} isCharging={isCharging} />
         <div className="absolute text-white/90 drop-shadow-md flex items-center justify-center">
            {icon}
         </div>
      </div>
      <span className="text-sm font-medium text-white/90 drop-shadow-sm font-sans">
        {level}%
      </span>
    </div>
  );
}

export default function BatteryWidget() {
  return (
    <div className="p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl flex gap-6 items-center w-fit select-none">
      <BatteryItem 
         icon={<Heart className="w-5 h-5 fill-current text-white" />} 
         level={100} 
      />
      <BatteryItem 
         icon={<AirPodsCaseIcon className="w-6 h-6" />}
         level={88} 
      />
      <BatteryItem 
         icon={<MagicMouseIcon className="w-[18px] h-[18px]" />} 
         level={100} 
      />
      <BatteryItem 
         icon={<AirPodsIcon className="w-6 h-6" />} 
         level={100} 
         isCharging
      />
    </div>
  );
}
