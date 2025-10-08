import Services from "@/components/Services";

export const metadata = {
  title: "Technical Services - TechWaveCare | Professional IT Solutions",
  description: "Professional technical solutions for common technology problems. Wi-Fi issues, printer problems, smart home setup, computer performance optimization and more. Expert technicians available 24/7.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="bg-neutral-950 min-h-screen pt-20">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Professional <span className="text-blue-500">Technical Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Expert solutions for all your technology challenges. From Wi-Fi connectivity and printer issues to smart home setup and computer optimization - we solve the technical problems you face every day.
            </p>
          </div>
        </div>
        <Services />
      </div>
    </>
  );
}