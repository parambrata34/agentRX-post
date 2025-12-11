import { Link } from 'react-router-dom';
import { Beaker, FileText, Scale, TrendingUp } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Beaker className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-slate-800">AgentRx</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                to="/compare"
                className="text-slate-600 hover:text-slate-800 font-medium transition-colors"
              >
                Compare
              </Link>
              <Link
                to="/history"
                className="text-slate-600 hover:text-slate-800 font-medium transition-colors"
              >
                History
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Agentic AI for Autonomous Drug Repurposing
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            Leverage multi-agent systems to discover new therapeutic indications,
            analyze clinical evidence, and accelerate drug repurposing decisions.
          </p>
          <Link
            to="/new"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Start New Analysis
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-blue-100 rounded-full">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
              Literature Agent
            </h3>
            <p className="text-slate-600 text-center">
              Scans thousands of research papers to identify molecular mechanisms,
              therapeutic pathways, and scientific evidence for repurposing.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-green-100 rounded-full">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
              Clinical Trials Agent
            </h3>
            <p className="text-slate-600 text-center">
              Analyzes ongoing and completed clinical trials to find real-world
              evidence of efficacy in alternative indications.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-amber-100 rounded-full">
                <Scale className="w-8 h-8 text-amber-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
              Patent & Market Agent
            </h3>
            <p className="text-slate-600 text-center">
              Evaluates intellectual property landscape, freedom to operate,
              and market opportunities for repurposed compounds.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            What You Can Do
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">
                  Find New Indications for a Drug
                </h4>
                <p className="text-slate-600">
                  Enter a molecule name and discover potential new therapeutic areas
                  backed by scientific evidence.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">
                  Find Candidate Drugs for a Disease
                </h4>
                <p className="text-slate-600">
                  Start with a disease and identify approved drugs that could be
                  repurposed based on mechanism overlap.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">
                  Compare Two Molecules
                </h4>
                <p className="text-slate-600">
                  Side-by-side analysis of multiple candidates for the same disease
                  to support portfolio decisions.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 mb-1">
                  Track Analysis History
                </h4>
                <p className="text-slate-600">
                  Review past analyses, reproduce results, and build institutional
                  knowledge over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
