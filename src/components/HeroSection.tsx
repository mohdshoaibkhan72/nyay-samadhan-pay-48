import heroIllustration from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              ApnaChallan
            </h1>
            <p className="text-3xl font-semibold text-primary">
              Har Challan ka Samadhan
            </p>
            <p className="text-lg text-muted-foreground">
              Fast, secure, and hassle-free way to settle your traffic challans online
            </p>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="relative">
            <img
              src={heroIllustration}
              alt="Traffic and legal justice illustration"
              className="w-full rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
