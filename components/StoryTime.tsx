import React, { useState } from 'react';
import { generateStory, generateIllustration, speakText } from '../services/geminiService';
import { BookOpen, Sparkles, Volume2, RotateCcw } from 'lucide-react';
import { StoryData } from '../types';

const StoryTime: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [story, setStory] = useState<StoryData | null>(null);
  const [storyImage, setStoryImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setStory(null);
    setStoryImage(null);

    try {
      // Fetch story text first to use its title for image if needed, or just use topic
      const storyData = await generateStory(topic);
      if (storyData) {
        setStory(storyData);
        
        // Generate image based on the generated title + topic for better context
        const img = await generateIllustration(`A scene from a children's story about ${topic}: ${storyData.title}`);
        setStoryImage(img);
        
        // Read title automatically
        speakText(storyData.title);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto p-4">
       <h2 className="text-3xl font-bold text-purple-600 mb-6 flex items-center gap-2">
        <BookOpen className="w-8 h-8" />
        Story Time
      </h2>

      {!story ? (
        <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-lg border-b-8 border-purple-200 text-center">
          <div className="mb-6">
            <span className="text-6xl">🏰</span>
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-4">What should the story be about?</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. A flying cat, A brave robot..."
              className="flex-1 p-3 border-2 border-purple-200 rounded-xl focus:border-purple-400 outline-none text-lg"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic}
              className="bg-purple-500 text-white p-3 rounded-xl font-bold hover:bg-purple-600 transition-colors disabled:opacity-50"
            >
              {isLoading ? <Sparkles className="animate-spin" /> : 'Create'}
            </button>
          </div>
          <div className="mt-4 flex gap-2 justify-center text-sm text-slate-400">
            <span className="bg-slate-100 px-2 py-1 rounded-lg cursor-pointer hover:bg-purple-100 hover:text-purple-500" onClick={() => setTopic('Dinosaur')}>🦖 Dinosaur</span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg cursor-pointer hover:bg-purple-100 hover:text-purple-500" onClick={() => setTopic('Space')}>🚀 Space</span>
            <span className="bg-slate-100 px-2 py-1 rounded-lg cursor-pointer hover:bg-purple-100 hover:text-purple-500" onClick={() => setTopic('Magic Forest')}>🍄 Forest</span>
          </div>
        </div>
      ) : (
        <div className="w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
          <div className="relative h-64 bg-purple-100">
             {storyImage ? (
               <img src={storyImage} alt="Story cover" className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-purple-300">
                 <Sparkles className="w-12 h-12 animate-pulse" />
               </div>
             )}
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
               <h1 className="text-3xl font-bold text-white drop-shadow-md">{story.title}</h1>
             </div>
             <button 
               onClick={() => setStory(null)}
               className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white text-slate-700 backdrop-blur-sm"
             >
               <RotateCcw size={20} />
             </button>
          </div>

          <div className="p-8">
            <div className="prose prose-lg max-w-none text-slate-600 leading-relaxed mb-8">
              <p>{story.content}</p>
            </div>

            <div className="flex justify-center mb-8">
               <button 
                  onClick={() => speakText(story.content)}
                  className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-3 rounded-full font-bold shadow-lg transform transition active:scale-95"
               >
                 <Volume2 /> Read to me
               </button>
            </div>

            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <h4 className="text-green-600 font-bold mb-2 uppercase text-sm tracking-wide">Key Vocabulary</h4>
              <div className="flex flex-wrap gap-2">
                {story.vocabulary.map((word, idx) => (
                  <span 
                    key={idx} 
                    className="bg-white text-green-700 px-3 py-1 rounded-lg shadow-sm border border-green-200 font-medium cursor-pointer hover:bg-green-100"
                    onClick={() => speakText(word)}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryTime;
