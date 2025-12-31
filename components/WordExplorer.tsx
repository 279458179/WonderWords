import React, { useState } from 'react';
import { generateWordDetails, generateIllustration, speakText } from '../services/geminiService';
import { Search, Volume2, Sparkles, Loader2 } from 'lucide-react';

const WordExplorer: React.FC = () => {
  const [inputWord, setInputWord] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<{
    word: string;
    definition: string;
    exampleSentence: string;
    chineseTranslation: string;
    imageUrl: string | null;
  } | null>(null);

  const handleSearch = async () => {
    if (!inputWord.trim()) return;
    setIsLoading(true);
    setData(null);

    try {
      // Parallel execution for speed
      const [textData, imageUrl] = await Promise.all([
        generateWordDetails(inputWord),
        generateIllustration(inputWord)
      ]);

      if (textData) {
        setData({
          word: inputWord,
          definition: textData.definition,
          exampleSentence: textData.exampleSentence,
          chineseTranslation: textData.chineseTranslation,
          imageUrl: imageUrl
        });
        // Auto speak the word when loaded
        speakText(inputWord);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4">
      <h2 className="text-3xl font-bold text-pink-500 mb-6 flex items-center gap-2">
        <Search className="w-8 h-8" />
        Word Explorer
      </h2>

      <div className="flex w-full gap-2 mb-8">
        <input
          type="text"
          value={inputWord}
          onChange={(e) => setInputWord(e.target.value)}
          placeholder="Type a word (e.g., Apple)"
          className="flex-1 p-4 rounded-2xl border-4 border-yellow-300 text-xl focus:outline-none focus:border-pink-400 shadow-md"
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="bg-green-400 hover:bg-green-500 text-white p-4 rounded-2xl font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Go!'}
        </button>
      </div>

      {data && (
        <div className="bg-white rounded-3xl p-6 shadow-xl border-4 border-blue-200 w-full animate-fade-in-up">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-1/2 aspect-square bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-slate-300">
              {data.imageUrl ? (
                <img src={data.imageUrl} alt={data.word} className="w-full h-full object-cover" />
              ) : (
                <div className="text-slate-400">No Image</div>
              )}
            </div>
            
            <div className="flex-1 flex flex-col gap-4 text-left w-full">
              <div className="flex justify-between items-start">
                 <div>
                    <h1 className="text-5xl font-bold text-blue-600 mb-1">{data.word}</h1>
                    <p className="text-xl text-slate-500 font-medium">{data.chineseTranslation}</p>
                 </div>
                 <button 
                  onClick={() => speakText(data.word)}
                  className="bg-yellow-400 text-white p-3 rounded-full hover:bg-yellow-500 shadow-sm transition-transform hover:scale-110"
                 >
                   <Volume2 className="w-8 h-8" />
                 </button>
              </div>

              <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
                <p className="text-sm text-pink-400 font-bold uppercase mb-1">Definition</p>
                <p className="text-lg text-slate-700 leading-snug">{data.definition}</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 relative group cursor-pointer" onClick={() => speakText(data.exampleSentence)}>
                <div className="absolute top-2 right-2 opacity-50">
                    <Volume2 className="w-4 h-4 text-blue-400" />
                </div>
                <p className="text-sm text-blue-400 font-bold uppercase mb-1">Example</p>
                <p className="text-lg text-slate-700 italic">"{data.exampleSentence}"</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WordExplorer;
