import { useEffect, useState } from 'react';
import { useLocation, useParams, Link } from 'react-router-dom';
import {
  Beaker,
  ArrowLeft,
  FileText,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Download,
} from 'lucide-react';
import { getAnalysisData, type AnalysisResult } from '../data/dummyData';
import { supabase } from '../lib/supabase';

export default function Results() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { mode, query } = location.state || {};
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

  useEffect(() => {
    const analysisData = getAnalysisData(query);
    setData(analysisData);

    saveToHistory();
  }, [query]);

  const saveToHistory = async () => {
    if (!query || !id) return;

    try {
      const analysisData = getAnalysisData(query);
      await supabase.from('analysis_history').insert({
        analysis_id: id,
        query_type: mode,
        query_name: query,
        status: 'completed',
        result_data: analysisData,
      });
    } catch (error) {
      console.error('Error saving to history:', error);
    }
  };

  if (!data) {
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
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <AlertCircle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">No Demo Data Available</h2>
            <p className="text-slate-600 mb-6">
              Demo data is only available for: Metformin, Aspirin, Imatinib, Idiopathic Pulmonary
              Fibrosis, Type 2 Diabetes
            </p>
            <Link
              to="/new"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Start New Analysis
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Green':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Yellow':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Red':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const getEvidenceColor = (strength: string) => {
    switch (strength) {
      case 'High':
        return 'text-green-700 bg-green-100';
      case 'Medium':
        return 'text-amber-700 bg-amber-100';
      case 'Low':
        return 'text-slate-700 bg-slate-100';
      default:
        return 'text-slate-700 bg-slate-100';
    }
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-4 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-slate-800 mb-2">Discovery Report</h1>
              <p className="text-lg text-slate-600">
                Analysis results for <span className="font-semibold">{query}</span>
              </p>
            </div>
            <button className="flex items-center space-x-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h2 className="text-2xl font-bold text-slate-800">Risk & IP Assessment</h2>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-slate-600 font-medium">Freedom to Operate:</span>
            <span
              className={`px-4 py-2 rounded-lg font-semibold border-2 ${getRiskColor(
                data.ipRisk
              )}`}
            >
              {data.ipRisk}
            </span>
          </div>
          <p className="text-slate-700 mt-4">{data.ipSummary}</p>
        </div>

        {data.mode === 'molecule' && data.repurposingCandidates && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">Top Repurposing Candidates</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Disease / Indication
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Evidence Strength
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Supporting Papers
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Ongoing Trials
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Mechanism Score
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.repurposingCandidates.map((candidate, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-medium text-slate-800">
                        {candidate.disease}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${getEvidenceColor(
                            candidate.evidenceStrength
                          )}`}
                        >
                          {candidate.evidenceStrength}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-slate-700">{candidate.papersCount}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            candidate.ongoingTrials
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {candidate.ongoingTrials ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-slate-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${candidate.mechanismOverlap}%` }}
                            />
                          </div>
                          <span className="text-sm text-slate-600">
                            {candidate.mechanismOverlap}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => setSelectedCandidate(candidate)}
                          className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {data.mode === 'disease' && data.drugCandidates && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">
                Top Repurposable Drugs for {query}
              </h2>
            </div>

            <div className="space-y-6">
              {data.drugCandidates.map((drug, idx) => (
                <div
                  key={idx}
                  className="border-2 border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-1">{drug.drugName}</h3>
                      <p className="text-slate-600">
                        Primary Indication: <span className="font-medium">{drug.primaryIndication}</span>
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getEvidenceColor(
                        drug.evidenceStrength
                      )}`}
                    >
                      {drug.evidenceStrength} Evidence
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-slate-600 mb-2">Mechanism Overlap</p>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 bg-slate-200 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full"
                          style={{ width: `${drug.mechanismOverlap}%` }}
                        />
                      </div>
                      <span className="text-lg font-bold text-slate-800">
                        {drug.mechanismOverlap}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 mb-4">
                    <p className="text-sm font-semibold text-slate-700 mb-1">Mechanism Summary</p>
                    <p className="text-slate-600">{drug.mechanism}</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-slate-600">Supporting Papers</p>
                      <p className="text-lg font-bold text-slate-800">{drug.papersCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Ongoing Trials</p>
                      <p className="text-lg font-bold text-slate-800">
                        {drug.ongoingTrials ? 'Yes' : 'No'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Patent Status</p>
                      <p className="text-sm font-medium text-slate-700">{drug.patentStatus}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedCandidate(drug)}
                    className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    View Full Evidence →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedCandidate && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedCandidate(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-200 sticky top-0 bg-white">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">
                    {selectedCandidate.disease || selectedCandidate.drugName}
                  </h3>
                  {selectedCandidate.mechanism && (
                    <p className="text-slate-600 mt-1">{selectedCandidate.mechanism}</p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <h4 className="text-lg font-bold text-slate-800">Key Papers</h4>
                </div>
                <div className="space-y-3">
                  {selectedCandidate.papers.map((paper: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 rounded-lg p-4">
                      <p className="font-medium text-slate-800 mb-1">{paper.title}</p>
                      <p className="text-sm text-slate-600">
                        {paper.authors} ({paper.year})
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedCandidate.trials && selectedCandidate.trials.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-slate-800 mb-3">Clinical Trials</h4>
                  <div className="space-y-3">
                    {selectedCandidate.trials.map((trial: any, idx: number) => (
                      <div key={idx} className="bg-blue-50 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium text-slate-800">{trial.title}</p>
                          <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                            {trial.phase}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">
                          ID: {trial.id} | Status: {trial.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedCandidate.patentNote && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-amber-800 mb-1">Patent Note</p>
                  <p className="text-sm text-amber-700">{selectedCandidate.patentNote}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
