import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Beaker, ArrowLeft } from 'lucide-react';

export default function NewAnalysis() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'molecule' | 'disease'>('molecule');
  const [moleculeName, setMoleculeName] = useState('');
  const [diseaseName, setDiseaseName] = useState('');
  const [targetDisease, setTargetDisease] = useState('');
  const [analysisDepth, setAnalysisDepth] = useState<'quick' | 'standard' | 'deep'>('standard');
  const [drugType, setDrugType] = useState('');
  const [developmentStage, setDevelopmentStage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const analysisId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const query = mode === 'molecule' ? moleculeName : diseaseName;

    navigate(`/run/${analysisId}`, {
      state: {
        mode,
        query,
        targetDisease,
        analysisDepth,
        drugType,
        developmentStage,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2">
            <Beaker className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-slate-800">RepurposeAI</span>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-8 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-6">
            New Analysis
          </h1>

          <div className="mb-8">
            <div className="flex space-x-4 mb-6">
              <button
                onClick={() => setMode('molecule')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  mode === 'molecule'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Molecule → Find Indications
              </button>
              <button
                onClick={() => setMode('disease')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  mode === 'disease'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Disease → Find Candidate Molecules
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'molecule' ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Molecule / Drug Name
                  </label>
                  <input
                    type="text"
                    value={moleculeName}
                    onChange={(e) => setMoleculeName(e.target.value)}
                    placeholder="e.g., Metformin, Aspirin, Imatinib"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    Demo data available for: Metformin, Aspirin, Imatinib
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Target Disease / Therapeutic Area (Optional)
                  </label>
                  <input
                    type="text"
                    value={targetDisease}
                    onChange={(e) => setTargetDisease(e.target.value)}
                    placeholder="e.g., NAFLD, Alzheimer's Disease"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Disease Name
                  </label>
                  <input
                    type="text"
                    value={diseaseName}
                    onChange={(e) => setDiseaseName(e.target.value)}
                    placeholder="e.g., Idiopathic Pulmonary Fibrosis, Type 2 Diabetes"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    Demo data available for: Idiopathic Pulmonary Fibrosis, Type 2 Diabetes
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Drug Type (Optional)
                    </label>
                    <select
                      value={drugType}
                      onChange={(e) => setDrugType(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Types</option>
                      <option value="small-molecule">Small Molecule</option>
                      <option value="biologic">Biologic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Development Stage (Optional)
                    </label>
                    <select
                      value={developmentStage}
                      onChange={(e) => setDevelopmentStage(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">All Stages</option>
                      <option value="approved">Approved</option>
                      <option value="phase-3">Phase 3</option>
                      <option value="phase-2">Phase 2</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Analysis Depth
              </label>
              <div className="grid grid-cols-3 gap-4">
                {(['quick', 'standard', 'deep'] as const).map((depth) => (
                  <button
                    key={depth}
                    type="button"
                    onClick={() => setAnalysisDepth(depth)}
                    className={`py-3 px-4 rounded-lg font-medium transition-all capitalize ${
                      analysisDepth === depth
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {depth}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-4 rounded-lg text-lg shadow-md hover:shadow-lg transition-all"
            >
              Run Autonomous Agents
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
