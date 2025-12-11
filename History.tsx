import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Beaker, ArrowLeft, Clock, CheckCircle, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HistoryRecord {
  id: string;
  analysis_id: string;
  query_type: 'molecule' | 'disease';
  query_name: string;
  status: string;
  created_at: string;
  result_data: any;
}

export default function History() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('analysis_history')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setHistory(data || []);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewReport = (record: HistoryRecord) => {
    navigate(`/report/${record.analysis_id}`, {
      state: {
        mode: record.query_type,
        query: record.query_name,
      },
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center text-slate-600 hover:text-slate-800 mb-8 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">Analysis History</h1>
              <p className="text-slate-600">
                Review past analyses and reproduce results from your knowledge base.
              </p>
            </div>
            <Link
              to="/new"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              New Analysis
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-slate-600 mt-4">Loading history...</p>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">No Analyses Yet</h3>
              <p className="text-slate-600 mb-6">
                Start your first analysis to build your knowledge base.
              </p>
              <Link
                to="/new"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Start New Analysis
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">
                      Query Type
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700 capitalize">
                          {record.query_type}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-medium text-slate-800">
                        {record.query_type === 'molecule' ? (
                          <>
                            {record.query_name}
                            <span className="text-slate-500"> → Find Indications</span>
                          </>
                        ) : (
                          <>
                            {record.query_name}
                            <span className="text-slate-500"> → Find Drugs</span>
                          </>
                        )}
                      </td>
                      <td className="py-4 px-4 text-slate-600 flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(record.created_at)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700 capitalize">
                          <CheckCircle className="w-4 h-4" />
                          <span>{record.status}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleViewReport(record)}
                          className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                        >
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
