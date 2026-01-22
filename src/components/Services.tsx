import { Server, Target, Brain } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Server className="w-12 h-12 text-blue-600" />,
      title: 'ERP Implementation Services',
      description: 'ERP finance systems implementations providing flexibility to a modern financial organization today and tomorrow. We provide strategic consultation for SAP, Oracle, and other platforms.'
    },
    {
      icon: <Target className="w-12 h-12 text-blue-600" />,
      title: 'Strategic Services',
      description: 'Business transformation consulting services to help organizations modernize their operations and drive sustainable growth through innovative strategies.'
    },
    {
      icon: <Brain className="w-12 h-12 text-blue-600" />,
      title: 'Gen AI services',
      description: 'Advanced AI solutions including machine learning, natural language processing, and intelligent automation to transform your business operations.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-[#0a1929] to-[#1e3a5f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-blue-400">
          Services We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
