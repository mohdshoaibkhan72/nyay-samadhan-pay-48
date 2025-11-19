import Header from "@/components/Header";

const Lawyers = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">Legal Support</h1>
        <p className="text-lg text-muted-foreground">
          Connect with expert lawyers for traffic-related legal matters.
        </p>
      </main>
    </div>
  );
};

export default Lawyers;
