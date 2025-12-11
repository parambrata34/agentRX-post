import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import NewAnalysis from './pages/NewAnalysis';
import RunProgress from './pages/RunProgress';
import Results from './pages/Results';
import Compare from './pages/Compare';
import History from './pages/History';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/new" element={<NewAnalysis />} />
        <Route path="/run/:id" element={<RunProgress />} />
        <Route path="/report/:id" element={<Results />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </Router>
  );
}

export default App;
