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

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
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
