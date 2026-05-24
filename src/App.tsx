/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Games from './pages/Games';
import PaymentModal from './components/PaymentModal';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/games" element={<Games />} />
          </Routes>
        </main>
        
        {/* Global Payment Modal overlay. We'll use a standard local state to trigger it in Landing, but for simplicity we render it in Landing. */}
        {/* Or we could use a global context, but placing it in Landing is enough. */}
      </div>
    </BrowserRouter>
  );
}
