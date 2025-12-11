import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Beaker, CheckCircle2, Loader2, Clock } from 'lucide-react';

type AgentStatus = 'pending' | 'running' | 'done';

interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  logs: string[];
}

export default function RunProgress() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { mode, query, targetDisease, analysisDepth } = location.state || {};

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 'literature',
      name: 'Literature Agent',
      description: 'Scanning research papers and scientific databases',
      status: 'pending',
      logs: [],
    },
    {
      id: 'clinical',
      name: 'Clinical Trials Agent',
      description: 'Analyzing ongoing and completed trials',
      status: 'pending',
      logs: [],
    },
    {
      id: 'patent',
      name: 'Patent Agent',
      description: 'Evaluating IP landscape and freedom to operate',
      status: 'pending',
      logs: [],
    },
    {
      id: 'market',
      name: 'Market Insight Agent',
      description: 'Assessing market opportunities and competition',
      status: 'pending',
      logs: [],
    },
  ]);

  const [synthesizing, setSynthesizing] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const runAgents = async () => {
      const depthTiming = {
        quick: 2000,
        standard: 3000,
        deep: 4000,
      };

      const timing = depthTiming[analysisDepth as keyof typeof depthTiming] || 3000;

      for (let i = 0; i < agents.length; i++) {
        setAgents((prev) =>
          prev.map((agent, idx) =>
            idx === i ? { ...agent, status: 'running' } : agent
          )
        );

        await new Promise((resolve) => setTimeout(resolve, timing));

        const agentLogs = generateLogs(agents[i].id, query);
        setAgents((prev) =>
          prev.map((agent, idx) =>
            idx === i
              ? { ...agent, status: 'done', logs: agentLogs }
              : agent
          )
        );

        setProgress(((i + 1) / agents.length) * 100);
      }

      setSynthesizing(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      navigate(`/report/${id}`, {
        state: {
          mode,
          query,
          targetDisease,
          analysisDepth,
        },
      });
    };

    runAgents();
  }, []);

  const generateLogs = (agentId: string, query: string): string[] => {
    const logs: Record<string, string[]> = {
      literature: [
        `Initializing PubMed search for "${query}"`,
        `Found 247 relevant papers in the last 5 years`,
        `Extracting mechanisms and pathways...`,
        `Identified 12 key molecular targets`,
        `Analysis complete`,
      ],
      clinical: [
        `Querying ClinicalTrials.gov database`,
        `Found 18 active trials involving "${query}"`,
        `Analyzing trial phases and outcomes`,
        `Identified 5 trials in alternative indications`,
        `Evidence synthesis complete`,
      ],
      patent: [
        `Searching patent databases (USPTO, EPO, WIPO)`,
        `Found 34 relevant patents`,
        `Analyzing claims and expiration dates`,
        `Evaluating freedom to operate`,
        `IP landscape assessment complete`,
      ],
      market: [
        `Analyzing market size and competition`,
        `Evaluating pricing and reimbursement data`,
        `Assessing regulatory pathways`,
        `Estimating development costs`,
        `Market analysis complete`,
      ],
    };

    return logs[agentId] || [];
  };

  const getStatusIcon = (status: AgentStatus) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-slate-400" />;
      case 'running':
        return <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />;
      case 'done':
        return <CheckCircle2 className="w-6 h-6 text-green-600" />;
    }
  };

  const getStatusColor = (status: AgentStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-slate-100 border-slate-200';
      case 'running':
        return 'bg-blue-50 border-blue-300 shadow-md';
      case 'done':
        return 'bg-green-50 border-green-200';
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Analysis in Progress
          </h1>
          <p className="text-slate-600 mb-6">
            {mode === 'molecule' ? (
              <>
                Finding new indications for <span className="font-semibold">{query}</span>
                {targetDisease && (
                  <>
                    {' '}
                    with focus on <span className="font-semibold">{targetDisease}</span>
                  </>
                )}
              </>
            ) : (
              <>
                Finding candidate molecules for <span className="font-semibold">{query}</span>
              </>
            )}
          </p>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-slate-600 mb-2">
              <span>Overall Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {synthesizing && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center space-x-3">
              <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
              <span className="text-blue-800 font-medium">
                Synthesizing results and generating report...
              </span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-slate-800 text-white px-6 py-3 rounded-lg font-semibold">
              Master Orchestrator
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className={`border-2 rounded-xl p-6 transition-all ${getStatusColor(
                  agent.status
                )}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-800">{agent.name}</h3>
                  {getStatusIcon(agent.status)}
                </div>
                <p className="text-sm text-slate-600 mb-4">{agent.description}</p>

                {agent.logs.length > 0 && (
                  <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-green-400 space-y-1">
                    {agent.logs.map((log, idx) => (
                      <div key={idx}>&gt; {log}</div>
                    ))}
                  </div>
                )}

                {agent.status === 'pending' && (
                  <div className="text-sm text-slate-500 italic">Waiting to start...</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
