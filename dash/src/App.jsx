import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import CustomerList from './components/CustomerList.jsx';
import SalesAnalytics from './components/SalesAnalytics.jsx';
import ExpenditureDetails from './components/ExpenditureDetails.jsx';
import InvoiceList from './components/InvoiceList.jsx';
import Projects from './components/Projects.jsx';
import ProjectDetails from './components/ProjectDetails.jsx';
import Revenue from './components/Revenue.jsx';
import AddProject from './components/AddProject.jsx';
import './styles/dashboard.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<ProductGrid />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/sales-analytics" element={<SalesAnalytics />} />
            <Route path="/expenditure" element={<ExpenditureDetails />} />
            <Route path="/invoices" element={<InvoiceList />} />
            <Route path="/projects/add" element={<AddProject />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/revenue" element={<Revenue />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;