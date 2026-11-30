import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div>
      <SEO title="Pagina non trovata" description="La pagina cercata non esiste o è stata spostata." path="/404" noIndex />
      <section className="bg-mv-blue py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-6xl md:text-7xl font-bold text-mv-teal-light mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Pagina non trovata</h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            La pagina che stai cercando non esiste o potrebbe essere stata spostata.
          </p>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-mv-teal text-white font-semibold rounded-lg hover:bg-mv-teal-light transition-colors focus:outline-none focus:ring-2 focus:ring-mv-teal focus:ring-offset-2">
              <Home className="w-5 h-5" aria-hidden="true" />
              Torna alla home
            </Link>
            <Link to="/contatti" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-mv-blue font-semibold rounded-lg border border-mv-warm hover:border-mv-teal transition-colors focus:outline-none focus:ring-2 focus:ring-mv-teal focus:ring-offset-2">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
