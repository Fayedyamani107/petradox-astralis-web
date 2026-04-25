import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Staff from './Staff';
import Store from './Store';
import Forum from './Forum';
import Support from './Support';
import Rules from './Rules';
import Punishments from './Punishments';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/store" element={<Store />} />
        <Route path="/forum" element={<Forum />} />
        <Route path="/support" element={<Support />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/punishments" element={<Punishments />} />
      </Routes>
    </Router>
  );
}

export default App;
