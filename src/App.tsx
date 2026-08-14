import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './lib/store';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Sell from './pages/Sell';
import ListingDetail from './pages/ListingDetail';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import WantedForm from './pages/WantedForm';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/listing/:id" element={<ListingDetail />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/wanted" element={<WantedForm />} />
            </Routes>
          </main>
          <Footer />
          <ToastContainer />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}
