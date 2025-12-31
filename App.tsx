import React, { useState } from 'react';
import { AppMode } from './types';
import WordExplorer from './components/WordExplorer';
import ChatBuddy from './components/ChatBuddy';
import StoryTime from './components/StoryTime';
import { Home, MessageCircle, BookOpen, Star } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);

  const renderContent = () => {
    switch (mode) {
      case AppMode.WORD_EXPLORER:
        return <WordExplorer />;
      case AppMode.CHAT_BUDDY:
        return <ChatBuddy />;
      case AppMode.STORY_TIME:
        return <StoryTime />;
      case AppMode.HOME:
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto px-4">
             <div className="mb-8 text-center animate-bounce-slow">
               <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mb-4 drop-shadow-sm">
                 WonderWords
               </h1>
               <p className="text-2xl text-slate-500 font-medium">Learn English & Have Fun!</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
               <button 
                onClick={() => setMode(AppMode.WORD_EXPLORER)}
                className="group relative overflow-hidden bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-8 border-pink-200 hover:-translate-y-2"
               >
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <Star className="w-24 h-24 text-pink-500" />
                 </div>
                 <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-4 text-pink-500">
                    <Star className="w-8 h-8" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-800 mb-2">Word Explorer</h3>
                 <p className="text-slate-500">Learn new words with magic pictures and sounds!</p>
               </button>

               <button 
                onClick={() => setMode(AppMode.CHAT_BUDDY)}
                className="group relative overflow-hidden bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-8 border-indigo-200 hover:-translate-y-2"
               >
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <MessageCircle className="w-24 h-24 text-indigo-500" />
                 </div>
                 <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4 text-indigo-500">
                    <MessageCircle className="w-8 h-8" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-800 mb-2">Chat Buddy</h3>
                 <p className="text-slate-500">Talk to Pudding the Panda. He loves to chat!</p>
               </button>

               <button 
                onClick={() => setMode(AppMode.STORY_TIME)}
                className="group relative overflow-hidden bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-8 border-green-200 hover:-translate-y-2"
               >
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <BookOpen className="w-24 h-24 text-green-500" />
                 </div>
                 <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4 text-green-500">
                    <BookOpen className="w-8 h-8" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-800 mb-2">Story Time</h3>
                 <p className="text-slate-500">Create fun stories about anything you like!</p>
               </button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <header className="p-4 flex justify-between items-center max-w-6xl mx-auto w-full">
        <div 
          className="font-black text-2xl tracking-tighter text-pink-500 cursor-pointer flex items-center gap-2"
          onClick={() => setMode(AppMode.HOME)}
        >
          <span className="text-3xl">🎈</span> WonderWords
        </div>
        {mode !== AppMode.HOME && (
          <button 
            onClick={() => setMode(AppMode.HOME)}
            className="bg-white px-4 py-2 rounded-xl text-slate-600 font-bold shadow-sm hover:bg-slate-50 border-2 border-slate-100"
          >
            <Home className="w-5 h-5 inline-block mr-1 mb-1" /> Home
          </button>
        )}
      </header>

      <main className="flex-1 w-full mt-4">
        {renderContent()}
      </main>

      {/* Decorative background elements */}
      <div className="fixed top-20 left-10 text-6xl opacity-20 -z-10 pointer-events-none animate-pulse">☁️</div>
      <div className="fixed bottom-10 right-10 text-6xl opacity-20 -z-10 pointer-events-none animate-bounce">🌟</div>
    </div>
  );
};

export default App;
