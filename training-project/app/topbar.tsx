import React from 'react';

const Topbar = () => {
    return (
    <div className="w-full flex items-center justify-between bg-zinc-900 px-4 py-2 shadow-sm border-b border-zinc-800 fixed top-0 left-0 right-0">
      {/* Left Section: Logo/Title */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 via-red-500 to-blue-600 rounded-full flex items-center justify-center">
          {/* Placeholder for logo image */}
          <span className="text-xs font-black text-black"></span>
        </div>
        <span className="ml-2 text-sm text-white font-extrabold tracking-wider">Train</span>
      </div>

      {/* Center Section: Live Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-zinc-800 rounded px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
          </span>
          <span className="text-xs text-green-400 font-bold">Online</span>
        </div>
        <div className="flex items-center gap-2">
          {/* Placeholder user icon */}
          <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
          <span className="text-xs text-white font-semibold">0</span>
        </div>
      </div>

      {/* Right Section: Buttons */}
      <div className="flex items-center gap-2">
        <button className="bg-zinc-800 text-xs text-red-400 font-semibold rounded px-3 py-1 border border-red-800 hover:bg-red-900 transition duration-150">
          <span className="mr-1">⏹️</span>
         
        </button>
        <button className="bg-red-600 hover:bg-red-700 text-xs font-bold text-white px-4 py-1 rounded shadow transition duration-150">
          Offline
        </button>
      </div>
    </div>
    );
};

export default Topbar;