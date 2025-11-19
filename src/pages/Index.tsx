import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import VehicleForm from "@/components/VehicleForm";
import ServicesSection from "@/components/ServicesSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <VehicleForm />
      <ServicesSection />
    </div>
  );
};

export default Index;
