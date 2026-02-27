/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Experience from './components/Experience';
import Coverage from './components/Coverage';
import Footer from './components/Footer';

export default function App() {
  return (
      <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Experience />
        <Coverage />
      </main>
      <Footer />
    </div>
  );
}
