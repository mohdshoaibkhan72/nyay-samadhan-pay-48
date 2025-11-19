import Header from "@/components/Header";

const Resources = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">Resources</h1>
        <p className="text-lg text-muted-foreground">
          Browse helpful guides and resources about traffic rules and challans.
        </p>
      </main>
    </div>
  );
};

export default Resources;
