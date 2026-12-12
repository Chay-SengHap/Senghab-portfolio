import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CertificatesGrid from '../components/CertificatesGrid';
import GlobalBackgroundDoodles from '../components/GlobalBackgroundDoodles';

export default function CertificatesPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <section className="relative min-h-[75vh] px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <GlobalBackgroundDoodles minimal />
      <div className="relative z-10 mx-auto max-w-5xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-4 py-1.5 font-mono text-xs font-medium text-ink shadow-[1.5px_1.5px_0px_#20201F] transition hover:-translate-y-0.5 hover:border-indigo-sketch hover:bg-indigo-tint"
        >
          <ArrowLeft size={13} />
          <span>Back to Portfolio</span>
        </Link>

        <CertificatesGrid />
      </div>
    </section>
  );
}
