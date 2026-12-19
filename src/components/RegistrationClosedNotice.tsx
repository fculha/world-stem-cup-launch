import { Link } from 'react-router-dom';
import { Trophy, ArrowLeft } from 'lucide-react';
import { REGISTRATION_CLOSED_TITLE, REGISTRATION_CLOSED_TEXT } from '../config/registration';

/* Temporary registration pause: the neutral notice shown while PUBLIC_REGISTRATION_OPEN is false
   (src/config/registration.ts). It contains no form and sends no request. */

const LINKS: [string, string][] = [
  ['/', 'Home'],
  ['/how-it-works', 'How It Works'],
  ['/parents-schools', 'Parents & Schools'],
];

/* The notice card. On the homepage the "Home" link is left out, because the visitor is already there. */
export function RegistrationClosedNotice({ headingLevel = 'h2', showHome = true }: { headingLevel?: 'h1' | 'h2'; showHome?: boolean }) {
  const Heading = headingLevel;
  const links = showHome ? LINKS : LINKS.filter(([to]) => to !== '/');
  return (
    <div className="bg-[#16213e] rounded-2xl p-8 border border-white/10 text-center" role="status" data-registration-closed-notice>
      <Heading className="text-2xl md:text-3xl font-bold mb-4">{REGISTRATION_CLOSED_TITLE}</Heading>
      <p className="text-white/70 leading-relaxed max-w-xl mx-auto">{REGISTRATION_CLOSED_TEXT}</p>
      <nav aria-label="Continue browsing" className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        {links.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/20 text-white/90 hover:bg-white/10 transition-colors font-semibold"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

/* Full page for /register/school-admin, /register/teacher and /register/student, in the same layout as those pages. */
export default function RegistrationClosedPage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a3e] via-[#0a0a1a] to-[#1a0a2e]"></div>
      <div className="absolute inset-0 opacity-30 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#4361ee] rounded-full filter blur-[128px]"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-[#f72585] rounded-full filter blur-[128px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <Link to="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-3">
              <Trophy className="w-10 h-10 text-yellow-400" />
              <span className="text-2xl font-bold">World STEM Cup</span>
            </Link>
          </div>
          <RegistrationClosedNotice headingLevel="h1" />
        </div>
      </main>
    </div>
  );
}
