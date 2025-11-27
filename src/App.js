import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Voos from "./pages/voos";
import Financeiro from "./pages/Financeiro";
import { ClienteProvider } from "./context/ClienteContext";
import Suporte from "./pages/Suporte";
import Conta from "./pages/Conta";

function App() {
  return (
    <ClienteProvider>
      <Router>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/conta" element={<Conta />} />
          <Route path="/dashboard/voos" element={<Voos />} />
          <Route path="/dashboard/financeiro" element={<Financeiro />} />
          <Route path="/dashboard/suporte" element={<Suporte />} />
        </Routes>
      </Router>
    </ClienteProvider>
  );
}

export default App;
