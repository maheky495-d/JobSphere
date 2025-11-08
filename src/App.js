import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import JobDetail from './components/JobDetail';
import About from './components/About';
import Companies from './components/Companies'; import AppliedJobs from './components/AppliedJobs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs/cloud-engineer" element={<JobDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/applied-jobs" element={<AppliedJobs />} />
        <Route path="/jobs/:jobId" element={<JobDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
