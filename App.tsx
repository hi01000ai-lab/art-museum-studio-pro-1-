
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import ArtGenerator from './pages/ArtGenerator';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<ArtGenerator />} />
          {/* Add more routes here in the future, e.g., gallery, settings */}
          <Route path="*" element={<ArtGenerator />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
