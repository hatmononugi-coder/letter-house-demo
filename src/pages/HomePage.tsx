import { useState } from 'react';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { LocationSection } from '../components/LocationSection';
import { MenuCatalog, type ExternalMenuFilter, type FilterTab } from '../components/MenuCatalog';
import { Navbar } from '../components/Navbar';
import { ReservationForm } from '../components/ReservationForm';
import { ReservationModal } from '../components/ReservationModal';
import { StorySignatureSection } from '../components/StorySignatureSection';
import type { ReservationSummary } from '../lib/booking';

export function HomePage() {
  const [reservationSummary, setReservationSummary] = useState<ReservationSummary | null>(null);
  const [menuFilter, setMenuFilter] = useState<ExternalMenuFilter | null>(null);

  function handleSelectSignature(category: FilterTab, searchQuery = '') {
    setMenuFilter({ category, searchQuery, nonce: Date.now() });
  }

  return (
    <div className="min-h-screen bg-[#F7F1E8] text-[#221610]">
      <Navbar />
      <main>
        <Hero />
        <StorySignatureSection onSelectSignature={handleSelectSignature} />
        <MenuCatalog externalFilter={menuFilter} />
        <ReservationForm onSuccess={(summary) => setReservationSummary(summary)} />
        <LocationSection />
      </main>
      <Footer />
      <ReservationModal
        summary={reservationSummary}
        onClose={() => setReservationSummary(null)}
      />
    </div>
  );
}
