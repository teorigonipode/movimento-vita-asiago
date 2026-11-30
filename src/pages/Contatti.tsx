import { useState } from 'react';
import { Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import SEO from '../components/SEO';
import { siteConfig } from '../config/site';

function CopyContact({ value, label }: { value: string; label: string }) {
  const [message, setMessage] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage('Copiato!');
    } catch {
      setMessage('Seleziona e copia il recapito manualmente.');
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-mv-blue px-3 py-2 text-sm font-semibold text-mv-blue hover:bg-mv-warm"
      >
        <Copy className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>
      <p role="status" className="mt-2 text-sm text-mv-blue">{message}</p>
    </div>
  );
}

export default function Contatti() {
  const cardClass = 'min-w-0 rounded-2xl bg-mv-cream border border-mv-warm p-5 sm:p-7';
  return (
    <div>
      <SEO title="Contatti" description="Contatta il Centro Aiuto alla Vita dell'Altopiano dei Sette Comuni: telefono, email, sede e orari." path="/contatti" />
      <section className="bg-mv-blue py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-mv-teal-light font-semibold uppercase tracking-wide text-sm mb-4">Siamo qui</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">Contatti</h1>
          <p className="text-lg text-white/80">Puoi chiamarci o scriverci direttamente. Ti risponderemo con discrezione.</p>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Come raggiungerci" subtitle="Scegli il modo più semplice per metterti in contatto con noi." />
          <div className="grid md:grid-cols-2 gap-5">
            <div className={cardClass}>
              <Phone className="w-8 h-8 text-mv-blue mb-5" aria-hidden="true" />
              <h2 className="font-semibold text-mv-blue mb-2">Telefono</h2>
              <a href={siteConfig.phone.href} className="text-mv-blue font-semibold underline underline-offset-4">{siteConfig.phone.display}</a>
              <p className="mt-2 text-sm text-gray-600">Tocca il numero per chiamarci.</p>
              <CopyContact value={siteConfig.phone.display} label="Copia numero" />
            </div>
            <div className={cardClass}>
              <Mail className="w-8 h-8 text-mv-blue mb-5" aria-hidden="true" />
              <h2 className="font-semibold text-mv-blue mb-2">Email</h2>
              <a href={`mailto:${siteConfig.email}`} className="text-mv-blue font-semibold text-sm sm:text-base leading-relaxed [overflow-wrap:anywhere] underline underline-offset-4">{siteConfig.email}</a>
              <p className="mt-2 text-sm text-gray-600">Apri il tuo programma di posta o copia l'indirizzo.</p>
              <CopyContact value={siteConfig.email} label="Copia email" />
            </div>
            <div className={cardClass}>
              <MapPin className="w-8 h-8 text-mv-blue mb-5" aria-hidden="true" />
              <h2 className="font-semibold text-mv-blue mb-2">Sede</h2>
              <span className="text-gray-600">{siteConfig.locationName}</span>
            </div>
            <div className={cardClass}>
              <Clock className="w-8 h-8 text-mv-blue mb-5" aria-hidden="true" />
              <h2 className="font-semibold text-mv-blue mb-2">Orari</h2>
              <ul className="text-gray-600 space-y-1">
                {siteConfig.openingHours.map((item) => <li key={item.day}><strong className="text-mv-blue">{item.day}</strong><br />{item.hours}</li>)}
              </ul>
            </div>
          </div>
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <p className="text-gray-600 leading-relaxed">Gli incontri si svolgono presso il Centro Giovanile di Asiago negli orari indicati. Per informazioni o per concordare un contatto, chiamaci o scrivici.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
