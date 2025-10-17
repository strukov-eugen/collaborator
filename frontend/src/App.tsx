import './styles/App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddAdPage = lazy(() => import("./pages/AddAdPage"));

function App() {
  return (
    <Router>
        <Suspense fallback={<div>Загрузка...</div>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-ad" element={<AddAdPage />} />
          </Routes>
        </Suspense>
    </Router>
  );
}

export default App;