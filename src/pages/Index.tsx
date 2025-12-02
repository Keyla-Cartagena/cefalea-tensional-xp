import { Header } from "@/components/Header";
import { PatientRegistrationForm } from "@/components/PatientRegistrationForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <PatientRegistrationForm />
      </main>
    </div>
  );
};

export default Index;
