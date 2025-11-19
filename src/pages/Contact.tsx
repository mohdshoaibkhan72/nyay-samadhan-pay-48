import Header from "@/components/Header";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <p className="text-lg text-muted-foreground">
          Get in touch with our support team for assistance.
        </p>
      </main>
    </div>
  );
};

export default Contact;
