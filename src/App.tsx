import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HeroSection } from './components/HeroSection';
import type { PanelKey } from './components/Navbar';
import { PanelModal } from './components/PanelModal';
import { ComoTrabajamosPage } from './pages/ComoTrabajamosPage';
import { ContactoPage } from './pages/ContactoPage';
import { ServiciosPage } from './pages/ServiciosPage';

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelKey>(null);

  return (
    <BrowserRouter>
      <main className="bg-[#000000] min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <HeroSection
                activePanel={activePanel}
                onOpenPanel={setActivePanel}
              />
            }
          />
          <Route
            path="/servicios"
            element={
              <ServiciosPage
                activePanel={activePanel}
                onOpenPanel={setActivePanel}
              />
            }
          />
          <Route
            path="/como-trabajamos"
            element={
              <ComoTrabajamosPage
                activePanel={activePanel}
                onOpenPanel={setActivePanel}
              />
            }
          />
          <Route
            path="/contacto"
            element={
              <ContactoPage
                activePanel={activePanel}
                onOpenPanel={setActivePanel}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <PanelModal activePanel={activePanel} onChangePanel={setActivePanel} />
      </main>
    </BrowserRouter>
  );
}
