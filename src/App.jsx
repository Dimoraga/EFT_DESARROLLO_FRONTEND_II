import { useState } from 'react';
import AboutView from './components/AboutView.jsx';
import CatalogView from './components/CatalogView.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import LoansView from './components/LoansView.jsx';

const VIEWS = { prestamos: LoansView, catalogo: CatalogView, nosotros: AboutView };

export default function App() {
  const [tab, setTab] = useState('prestamos');
  const View = VIEWS[tab];
  return (
    <div className="min-h-screen">
      <Header tab={tab} onTab={setTab} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6"><View /></main>
      <Footer />
    </div>
  );
}
