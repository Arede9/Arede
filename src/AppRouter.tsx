import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { App } from './App';
import { LandingPage } from './components/LandingPage';
export function AppRouter() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/tracker" element={<App />} />
      </Routes>
    </BrowserRouter>;
}