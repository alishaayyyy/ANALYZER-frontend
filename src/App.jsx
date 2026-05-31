import { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file first!");
    
    setLoading(true);
    setError(null);
    
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('https://analyzer-back.vercel.app/api/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze. Check backend logs!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-12">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            AI Resume Analyzer
          </h1>
          <p className="text-slate-400">Get instant AI-driven feedback on your CV</p>
        </div>

        {/* Upload Section */}
        <div className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700 flex flex-col items-center gap-4">
          <input 
            type="file" 
            accept=".pdf" 
            onChange={(e) => setFile(e.target.files[0])}
            className="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
          />
          <button 
            onClick={handleUpload} 
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Analyze Resume'}
          </button>
        </div>

        {/* Results */}
        {error && <p className="text-red-400 text-center">{error}</p>}

        {result && (
          <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Evaluation Score</h2>
              <span className="text-3xl font-black text-blue-400">{result.score}/100</span>
            </div>
            
            <div className="space-y-6">
              <section>
                <h4 className="text-emerald-400 font-bold mb-2 uppercase text-sm tracking-widest">Strengths</h4>
                <ul className="list-disc list-inside text-slate-300 space-y-1">
                  {result.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </section>

              <section>
                <h4 className="text-amber-400 font-bold mb-2 uppercase text-sm tracking-widest">Improvements</h4>
                <ul className="list-disc list-inside text-slate-300 space-y-1">
                  {result.improvements?.map((i, idx) => <li key={idx}>{i}</li>)}
                </ul>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;