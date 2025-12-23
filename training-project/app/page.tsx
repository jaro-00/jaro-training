import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black flex items-center justify-center">
      <div className="grid grid-cols-3 gap-6 p-10">
      <div className="col-span-2 flex flex-col justify-center">
        <span className="inline-block text-xs uppercase tracking-widest font-semibold bg-zinc-900 text-yellow-300 px-3 py-1 rounded mb-4 w-fit">
        
        </span>
        <h1 className="text-5xl font-extrabold text-white">
       
          <span className="text-yellow-400 italic"></span>
        </h1>
        <p className="mt-4 text-zinc-400 max-w-xl">
         
        </p>
        <button className="mt-8 px-6 py-3 rounded bg-yellow-400 text-zinc-900 font-bold text-lg shadow hover:bg-yellow-300 transition duration-150 w-fit">
       
        </button>
        <div className="mt-4 flex items-center gap-3">
          <span className="bg-zinc-700 rounded-full w-8 h-8 flex justify-center items-center text-sm text-white"></span>
          <span className="bg-red-600 rounded-full w-8 h-8 flex justify-center items-center text-sm text-white"></span>
          <span className="bg-blue-600 rounded-full w-8 h-8 flex justify-center items-center text-sm text-white"></span>
          <span className="ml-2 text-xs text-zinc-500"></span>
        </div>
      </div>
      <div className="col-span-1">
        <div className="bg-zinc-900 rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs text-yellow-400 font-semibold tracking-wide"></span>
            <span className="text-xs text-zinc-500 font-medium tracking-wide"></span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
             
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
            <div className="bg-zinc-800 p-3 rounded-md font-semibold text-white text-sm">
              
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
