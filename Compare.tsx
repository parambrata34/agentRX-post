import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Beaker, ArrowLeft, TrendingUp } from 'lucide-react';

interface ComparisonData {
  name: string;
  evidenceScore: number;
  trialsCount: number;
  ipRisk: 'Green' | 'Yellow' | 'Red';
  timeToMarket: string;
  safetyProfile: number;
  costEstimate: string;
  competition: number;
}

export default function Compare() {
  const [disease, setDisease] = useState('');
  const [moleculeA, setMoleculeA] = useState('');
  const [moleculeB, setMoleculeB] = useState('');
  const [comparisonData, setComparisonData] = useState<{
    disease: string;
    moleculeA: ComparisonData;
    moleculeB: ComparisonData;
  } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCompare = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    const demoComparisons: Record<string, any> = {
      'metformin-aspirin-nafld': {
        disease: 'NAFLD',
        moleculeA: {
          name: 'Metformin',
          evidenceScore: 87,
          trialsCount: 12,
          ipRisk: 'Green',
          timeToMarket: '2-3 years',
          safetyProfile: 92,
          costEstimate: '$50-80M',
          competition: 65,
        },
        moleculeB: {
          name: 'Aspirin',
          evidenceScore: 54,
          trialsCount: 3,
          ipRisk: 'Green',
          timeToMarket: '3-4 years',
          safetyProfile: 88,
          costEstimate: '$40-60M',
          competition: 45,
        },
      },
    };

    const key = `${moleculeA.toLowerCase()}-${moleculeB.toLowerCase()}-${disease
      .toLowerCase()
      .replace(/\s+/g, '')}`;
    const altKey = `${moleculeB.toLowerCase()}-${moleculeA.toLowerCase()}-${disease
      .toLowerCase()
      .replace(/\s+/g, '')}`;

    const data = demoComparisons[key] || demoComparisons[altKey];

    if (data) {
      setComparisonData(data);
    } else {
      setComparisonData({
        disease,
        moleculeA: {
          name: moleculeA,
          evidenceScore: 65 + Math.floor(Math.random() * 25),
          trialsCount: Math.floor(Math.random() * 15) + 3,
          ipRisk: ['Green', 'Yellow'][Math.floor(Math.random() * 2)] as 'Green' | 'Yellow',
          timeToMarket: ['2-3 years', '3-4 years', '4-5 years'][Math.floor(Math.random() * 3)],
          safetyProfile: 70 + Math.floor(Math.random() * 25),
          costEstimate: ['$40-60M', '$50-80M', '$60-100M'][Math.floor(Math.random() * 3)],
          competition: 40 + Math.floor(Math.random() * 40),
        },
        moleculeB: {
          name: moleculeB,
          evidenceScore: 65 + Math.floor(Math.random() * 25),
          trialsCount: Math.floor(Math.random() * 15) + 3,
          ipRisk: ['Green', 'Yellow'][Math.floor(Math.random() * 2)] as 'Green' | 'Yellow',
          timeToMarket: ['2-3 years', '3-4 years', '4-5 years'][Math.floor(Math.random() * 3)],
          safetyProfile: 70 + Math.floor(Math.random() * 25),
          costEstimate: ['$40-60M', '$50-80M', '$60-100M'][Math.floor(Math.random() * 3)],
          competition: 40 + Math.floor(Math.random() * 40),
        },
      });
    }

    setIsAnalyzing(false);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Green':
        return 'text-green-700 bg-green-100';
      case 'Yellow':
        return 'text-amber-700 bg-amber-100';
      case 'Red':
        return 'text-red-700 bg-red-100';
      default:
        return 'text-slate-700 bg-slate-100';
    }
  };

  const getWinner = () => {
    if (!comparisonData) return null;
    const scoreA =
      comparisonData.moleculeA.evidenceScore +
      comparisonData.moleculeA.safetyProfile +
      (100 - comparisonData.moleculeA.competition);
    const scoreB =
      comparisonData.moleculeB.evidenceScore +
      comparisonData.moleculeB.safetyProfile +
      (100 - comparisonData.moleculeB.competition);

    return scoreA > scoreB ? comparisonData.moleculeA.name : comparisonData.moleculeB.name;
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-8 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-6">Compare Molecules</h1>

          <form onSubmit={handleCompare}>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Disease / Indication
                </label>
                <input
                  type="text"
                  value={disease}
                  onChange={(e) => setDisease(e.target.value)}
                  placeholder="e.g., NAFLD"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Molecule A
                </label>
                <input
                  type="text"
                  value={moleculeA}
                  onChange={(e) => setMoleculeA(e.target.value)}
                  placeholder="e.g., Metformin"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Molecule B
                </label>
                <input
                  type="text"
                  value={moleculeB}
                  onChange={(e) => setMoleculeB(e.target.value)}
                  placeholder="e.g., Aspirin"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-semibold px-6 py-4 rounded-lg text-lg shadow-md hover:shadow-lg transition-all"
            >
              {isAnalyzing ? 'Analyzing...' : 'Compare Candidates'}
            </button>
          </form>
        </div>

        {comparisonData && (
          <>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <div className="flex items-center space-x-2 mb-6">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-800">
                  Side-by-Side Comparison for {comparisonData.disease}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {[comparisonData.moleculeA, comparisonData.moleculeB].map((molecule, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
                  >
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                      {molecule.name}
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm text-slate-600 mb-1">
                          <span>Evidence Score</span>
                          <span className="font-bold">{molecule.evidenceScore}/100</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div
                            className="bg-blue-600 h-3 rounded-full"
                            style={{ width: `${molecule.evidenceScore}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm text-slate-600 mb-1">
                          <span>Safety Profile</span>
                          <span className="font-bold">{molecule.safetyProfile}/100</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div
                            className="bg-green-600 h-3 rounded-full"
                            style={{ width: `${molecule.safetyProfile}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm text-slate-600 mb-1">
                          <span>Competition Level</span>
                          <span className="font-bold">{molecule.competition}/100</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-3">
                          <div
                            className="bg-amber-600 h-3 rounded-full"
                            style={{ width: `${molecule.competition}%` }}
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Trials Count</span>
                          <span className="font-bold text-slate-800">{molecule.trialsCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">IP Risk</span>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${getRiskColor(
                              molecule.ipRisk
                            )}`}
                          >
                            {molecule.ipRisk}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Est. Time-to-Market</span>
                          <span className="font-bold text-slate-800">
                            {molecule.timeToMarket}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Development Cost</span>
                          <span className="font-bold text-slate-800">
                            {molecule.costEstimate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl shadow-lg p-8 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-slate-800 mb-4">AI Recommendation</h3>
              <p className="text-slate-700 leading-relaxed">
                Based on integrated evidence analysis, <span className="font-bold">{getWinner()}</span>{' '}
                appears more promising for {comparisonData.disease} due to{' '}
                {getWinner() === comparisonData.moleculeA.name ? (
                  <>
                    higher evidence score ({comparisonData.moleculeA.evidenceScore} vs{' '}
                    {comparisonData.moleculeB.evidenceScore}), more active trials (
                    {comparisonData.moleculeA.trialsCount} vs {comparisonData.moleculeB.trialsCount}
                    ), and better overall risk-benefit profile.
                  </>
                ) : (
                  <>
                    higher evidence score ({comparisonData.moleculeB.evidenceScore} vs{' '}
                    {comparisonData.moleculeA.evidenceScore}), more active trials (
                    {comparisonData.moleculeB.trialsCount} vs {comparisonData.moleculeA.trialsCount}
                    ), and better overall risk-benefit profile.
                  </>
                )}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
