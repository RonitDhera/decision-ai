"use client";

import { useState, KeyboardEvent } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [decision, setDecision] = useState('');
  const [loading, setLoading] = useState(false);
  const [examples] = useState([
    "Should I learn React or Vue.js for jobs?",
    "Start business or get job? I have 6 months savings.",
    "Node.js vs Python for backend career?",
    "Buy iPhone or save money?",
  ]);

  // Enter key handle karega
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Button clicked! Query:", query);
    
    if (!query.trim()) {
      console.log("Empty query!");
      alert("Please enter a decision question!");
      return;
    }
    
    setLoading(true);
    setDecision('');
    
    try {
      console.log("Calling API...");
      const res = await fetch('/api/decision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });
      
      console.log("API Response status:", res.status);
      
      const data = await res.json();
      console.log("API Data:", data);
      
      if (data.success) {
        setDecision(data.decision);
      } else {
        setDecision(`Error: ${data.error}\n\nFALLBACK DECISION: Take action now! ✅`);
      }
    } catch (error: any) {
      console.error("Fetch error:", error);
      setDecision('Network error! Check console. Try again.');
    }
    
    setLoading(false);
  };

  const useExample = (example: string) => {
    setQuery(example);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mt-10">
          🤖 AI Decision Maker
        </h1>
        <p className="text-center text-gray-600 mt-2">
          No more "it depends". Get one clear answer.
        </p>
        <p className="text-center text-sm text-gray-500 mt-1">
          Built in 3 hours • 100% Free
        </p>
        
        {/* Examples */}
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700 mb-3">Try these examples:</h3>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => useExample(ex)}
                className="px-4 py-2 bg-white hover:bg-gray-100 border rounded-full text-sm transition shadow-sm"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
        
        {/* Main Form */}
        <div className="mt-6 bg-white rounded-2xl shadow-xl p-6">
          <form onSubmit={handleSubmit}>
            <textarea 
              className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-black focus:ring-0 resize-none"
              placeholder="Example: Should I learn Laravel or .NET for jobs in Pakistan? I have 2 months..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              required
            />
            
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-500">
                Press Enter to submit • Shift+Enter for new line
              </span>
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="px-8 py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    DECIDING...
                  </span>
                ) : (
                  'TELL ME WHAT TO DO →'
                )}
              </button>
            </div>
          </form>
          
          {/* Result Display */}
          {decision && (
            <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl">
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  ✅
                </div>
                <h3 className="text-xl font-bold text-gray-900">AI Decision:</h3>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                <pre className="whitespace-pre-wrap font-sans text-gray-800">
                  {decision}
                </pre>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => navigator.clipboard.writeText(decision)}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700"
                >
                  Copy Decision
                </button>
                <button
                  onClick={() => setDecision('')}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
          
          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <h4 className="font-bold text-blue-800 mb-2">How it works:</h4>
            <ul className="text-sm text-blue-700 list-disc pl-5 space-y-1">
              <li>AI is forced to choose ONLY ONE option (not multiple)</li>
              <li>Explains why it chose that option with clear reasons</li>
              <li>Shows rejected options and why not chosen</li>
              <li>Never says "it depends" or "both are good"</li>
              <li>Enter key submits, Shift+Enter for new line</li>
            </ul>
          </div>
        </div>
        
        {/* Categories */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-bold">💼 Career</h3>
            <p className="text-sm text-gray-600">Job vs freelance? Which tech to learn?</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-bold">💻 Tech</h3>
            <p className="text-sm text-gray-600">Which framework? Which language?</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
            <h3 className="font-bold">💰 Business</h3>
            <p className="text-sm text-gray-600">Start business? Which niche?</p>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Decision AI — No More Maybe • Made with Next.js + OpenAI</p>
          <p className="mt-1">Launch your own in 3 hours!</p>
        </footer>
      </div>
    </div>
  );
}