import { useState, useEffect } from "react";
import { Battery, Wifi } from "lucide-react";

export default function MenuBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format: "Tue 14 Feb 10:23 PM"
  const formattedTime = time.toLocaleTimeString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="h-8 bg-white/60 backdrop-blur-xl border-b border-white/20 flex items-center justify-between px-4 text-sm font-medium select-none text-gray-800 shadow-sm">
      <div className="flex items-center gap-4">
        <span className="font-bold text-lg"></span>
        <span className="font-semibold">Walentynka</span>
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <span>Go</span>
        <span>Window</span>
        <span>Help</span>
      </div>

      <div className="flex items-center gap-4">
        <Battery className="w-5 h-5 opacity-80" />
        <Wifi className="w-4 h-4 opacity-80" />
        <span>{formattedTime}</span>
      </div>
    </div>
  );
}
