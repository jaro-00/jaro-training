import React from 'react';

const Sidebar = () => {
    return (
    <div className="fixed top-0 left-0 h-full w-20 bg-zinc-900 flex flex-col items-center py-4 shadow-lg border-r border-zinc-800 z-30 fixed top-10">
      {/* STATUS */}
      <div className="mb-8 mt-2 flex flex-col items-center gap-1">
        <div className="w-12 h-12 flex flex-col items-center justify-center rounded-xl bg-zinc-900 border border-red-900 mb-1 transition">
          <span className="w-7 h-7 flex items-center justify-center rounded-full bg-zinc-800">
            {/* Shield Icon */}
            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 3l7.5 4.5v6c0 5.52-6.01 8.5-7.5 9.25C7.5 22 3 18.5 3 14.5v-7L12 3z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
        <span className="text-[10px] text-red-400 font-bold tracking-wider"></span>
      </div>

      <div className="flex-1 flex flex-col gap-5 items-center w-full">

        {/* Divider */}
        <div className="my-2 w-10 h-[1px] bg-zinc-800"></div>

        {/* NETWORK */}
        <div className="relative flex flex-col items-center gap-1 group cursor-pointer">
          <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-zinc-900 hover:bg-zinc-800 transition">
            {/* Network grid icon */}
            <svg className="w-6 h-6 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="4" y="4" width="6" height="6" rx="1" />
              <rect x="14" y="4" width="6" height="6" rx="1" />
              <rect x="4" y="14" width="6" height="6" rx="1" />
              <rect x="14" y="14" width="6" height="6" rx="1" />
            </svg>
          </div>
          {/* Notification dot */}
          <span className="absolute right-1 top-1 block w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] text-zinc-400 tracking-widest">NETWORK</span>
        </div>

        {/* LIVE */}
        <div className="flex flex-col items-center gap-1 group cursor-pointer">
          <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-yellow-400/90 shadow-lg border-2 border-yellow-500">
            {/* Live/broadcast icon */}
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="3" />
              <path d="M17 12a5 5 0 00-5-5" />
              <path d="M7 12a5 5 0 015 5" />
              <path d="M19 12a7 7 0 00-7-7" />
              <path d="M5 12a7 7 0 017 7" />
            </svg>
          </div>
          <span className="text-[10px] text-yellow-700 font-bold tracking-widest">LIVE</span>
        </div>

        {/* RECORDS */}
    </div>
    </div>
    );
};

export default Sidebar;