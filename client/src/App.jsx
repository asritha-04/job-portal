import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import ApplyJob from './pages/ApplyJob';
import Applications from './pages/Applications';
import { useAppContext } from './context/AppContext';
import RecruiterLogin from './components/RecruiterLogin';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import ManageJobs from './pages/ManageJobs';
import ViewApplications from './pages/ViewApplications';

const App = () => {
  const { showRecruiterLogin } = useAppContext();

  return (
    <div>
      {showRecruiterLogin && <RecruiterLogin />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/applications" element={<Applications />} />

        {/* Dashboard Layout with nested pages */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="add-job" element={<AddJob />} />
          <Route path="jobs" element={<ManageJobs />} />
          <Route path="applications" element={<ViewApplications />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
