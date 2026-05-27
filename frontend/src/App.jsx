/**
 * Rutas principales:
 * /              → Landing (catálogo, cotización, editor de textos)
 * /admin/login   → Acceso panel
 * /admin/dashboard → CRM cotizaciones + CRUD productos
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ContentEditProvider } from './context/ContentEditContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';
import EditorToolbar from './components/EditorToolbar';
import RutaProtegida from './components/RutaProtegida';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const LayoutPublico = () => (
  <ContentEditProvider>
    <Navbar />
    <Home />
    <Footer />
    <WhatsAppBtn />
    <EditorToolbar />
  </ContentEditProvider>
);

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutPublico />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <RutaProtegida>
              <AdminDashboard />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<LayoutPublico />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
