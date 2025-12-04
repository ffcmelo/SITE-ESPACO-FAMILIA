import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ImplantsHero from "@/components/implants/ImplantsHero";
import WhatAreImplants from "@/components/implants/WhatAreImplants";
import ImplantTypes from "@/components/implants/ImplantTypes";
import ImplantProcess from "@/components/implants/ImplantProcess";
import BeforeAfter from "@/components/implants/BeforeAfter";
import ImplantDifferentials from "@/components/implants/ImplantDifferentials";
import ImplantFAQ from "@/components/implants/ImplantFAQ";
import ImplantTestimonials from "@/components/implants/ImplantTestimonials";
import ImplantCTA from "@/components/implants/ImplantCTA";
import PaymentMethods from "@/components/shared/PaymentMethods";

const Implantes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ImplantsHero />
        <WhatAreImplants />
        <ImplantTypes />
        <ImplantProcess />
        <BeforeAfter />
        <ImplantDifferentials />
        <ImplantFAQ />
        <PaymentMethods />
        <ImplantTestimonials />
        <ImplantCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Implantes;
