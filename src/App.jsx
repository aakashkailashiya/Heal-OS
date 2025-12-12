import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AIProvider } from './context/AIContext';
import Dashboard from './pages/Dashboard';
import Protocol from './pages/Protocol';
import BrainCoach from './pages/BrainCoach';
import Nutrition from './pages/Nutrition';
import IndianDiet from './pages/IndianDiet';
import Tools from './pages/Tools';
import Settings from './pages/Settings';

function App() {
  return (
    <AIProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/protocol" element={<Protocol />} />
            <Route path="/brain" element={<BrainCoach />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/indian-diet" element={<IndianDiet />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AIProvider>
  );
}

export default App;
