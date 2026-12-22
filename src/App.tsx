import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BranchesSection } from './components/BranchesSection';
import { ComingSoonSection } from './components/ComingSoonSection';
import { ContactSection } from './components/ContactSection';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { ScooterProduct } from './siteConfig';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedScooter, setSelectedScooter] = useState<ScooterProduct | null>(null);

  const handleOpenGeneralEnquiry = () => {
    setSelectedScooter(null);
    setModalOpen(true);
  };

  const handleEnquireScooter = (scooter?: ScooterProduct | null) => {
    setSelectedScooter(scooter ?? null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#181613]">
      <Navbar onOpenEnquiry={handleOpenGeneralEnquiry} />

      <main>
        {/* 1. Home */}
        <HeroSection />

        {/* 2. About */}
        <AboutSection />

        {/* 3. Products ("Our Scooters") */}
        <ProductsSection onEnquireScooter={handleEnquireScooter} />

        {/* 4. Our Showroom & Branches */}
        <BranchesSection />

        {/* 5. Customer Reviews (Direct WhatsApp Feedback) */}
        <CustomerReviewsSection />

        {/* 6. Upcoming Scooters */}
        <ComingSoonSection />
      </main>

      {/* 7. Contact */}
      <ContactSection />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />

      {/* Scooter Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        selectedScooter={selectedScooter}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
