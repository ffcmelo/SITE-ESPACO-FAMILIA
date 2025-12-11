import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import HeroSection from "@/components/home/HeroSection";
import DifferentialsSection from "@/components/home/DifferentialsSection";
import PlansSection from "@/components/home/PlansSection";
import CheckInSection from "@/components/home/CheckInSection";
import TreatmentPlanSection from "@/components/home/TreatmentPlanSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactSection from "@/components/home/ContactSection";
import PaymentMethods from "@/components/shared/PaymentMethods";
import SmileDecoration from "@/components/ui/SmileDecoration";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Decorações de Sorriso no Fundo */}
      <SmileDecoration
        className="absolute top-32 left-[-20px] opacity-10 -rotate-15 z-0 grayscale"
        size={200}
      />
      <SmileDecoration
        className="absolute top-[800px] right-[-30px] opacity-10 rotate-12 z-0 grayscale"
        size={300}
      />
      <SmileDecoration
        className="absolute top-[1600px] left-10 opacity-5 -rotate-6 z-0"
        size={150}
      />
      <Header />
      <main>
        <HeroSection />
        <DifferentialsSection />
        <PlansSection />
        <CheckInSection />
        <TreatmentPlanSection />
        <TeamSection />
        <TestimonialsSection />
        <PaymentMethods />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
