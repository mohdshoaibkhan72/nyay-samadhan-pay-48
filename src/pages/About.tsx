import Header from "@/components/Header";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">About ApnaChallan</h1>
        <p className="text-lg text-muted-foreground">
          Coming soon - Learn more about our mission to simplify traffic challan management across India.
        </p>
      </main>
    </div>
  );
};

export default About;
