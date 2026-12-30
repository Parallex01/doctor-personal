import Hero from "@/components/home/Hero";
import QuickAppointment from "@/components/home/QuickAppointment";
import CredentialsSection from "@/components/home/CredentialsSection";
import ServicesSection from "@/components/home/ServicesSection";
import ConsultationJourney from "@/components/home/ConsultationJourney";
import PharmacyBanner from "@/components/home/PharmacyBanner";
import ClinicSection from "@/components/home/ClinicSection";

export default function HomePage() {
  return (
    <>
      <Hero />

      <QuickAppointment />

      <CredentialsSection />

      <ServicesSection />

      <ConsultationJourney />

      <PharmacyBanner />

      <ClinicSection />
    </>
  );
}