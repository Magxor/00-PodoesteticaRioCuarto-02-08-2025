import React from 'react';
import { Footprints, Home, Phone, Clock, Award, CheckCircle, MessageCircle, Star, MapPin, Shield } from 'lucide-react';

function App() {
  const whatsappNumber = "5493585141089";
  const whatsappMessage = "Hola, me comunico desde tu web \"PodoEstetica\" creada por Magxor, Quiero saber más de tus servicios.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const services = [
    { 
      title: "Tratamiento de uñas encarnadas", 
      description: "Solución profesional y sin dolor para uñas encarnadas, evitando complicaciones futuras."
    },
    { 
      title: "Eliminación de callosidades", 
      description: "Técnicas especializadas para eliminar callos y durezas, devolviendo la suavidad a tus pies."
    },
    { 
      title: "Tratamiento para hongos", 
      description: "Diagnóstico y tratamiento efectivo para infecciones por hongos en uñas y piel."
    },
    { 
      title: "Pedicura estética", 
      description: "Cuidado completo que combina salud y belleza para tus pies."
    },
    { 
      title: "Asesoramiento personalizado", 
      description: "Consejos profesionales para el cuidado diario de tus pies según tus necesidades específicas."
    }
  ];

  const benefits = [
    {
      text: "Profesional certificado con años de experiencia",
      icon: <Award className="h-6 w-6" />
    },
    {
      text: "Materiales e instrumentos esterilizados",
      icon: <Shield className="h-6 w-6" />
    },
    {
      text: "Atención personalizada según tus necesidades",
      icon: <CheckCircle className="h-6 w-6" />
    },
    {
      text: "Servicio a domicilio sin costo adicional",
      icon: <Home className="h-6 w-6" />
    },
    {
      text: "Horarios flexibles adaptados a tu disponibilidad",
      icon: <Clock className="h-6 w-6" />
    },
    {
      text: "Seguimiento post-tratamiento",
      icon: <MessageCircle className="h-6 w-6" />
    }
  ];

  const testimonials = [
    {
      name: "María Fernández",
      text: "El servicio a domicilio fue excelente. La profesional llegó puntual y realizó un trabajo impecable con mis uñas encarnadas. Muy recomendable.",
      rating: 5
    },
    {
      name: "Carlos Rodríguez",
      text: "Sufría de callosidades severas que me impedían caminar cómodamente. Después del tratamiento, mis pies están como nuevos. ¡Increíble servicio!",
      rating: 5
    },
    {
      name: "Laura Gómez",
      text: "Mis Pies quedaron como nuevos, me siento más cómoda y conforme.",
      rating: 4
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Footprints className="h-8 w-8 text-[#2c7a7b]" />
            <h1 className="ml-2 text-2xl font-bold text-[#2c7a7b]">PodoEstetica</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#servicios" className="text-gray-600 hover:text-[#2c7a7b] transition-colors">Servicios</a>
            <a href="#beneficios" className="text-gray-600 hover:text-[#2c7a7b] transition-colors">Beneficios</a>
            <a href="#testimonios" className="text-gray-600 hover:text-[#2c7a7b] transition-colors">Testimonios</a>
            <a href="#contacto" className="text-gray-600 hover:text-[#2c7a7b] transition-colors">Contacto</a>
          </nav>
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md flex items-center transition-colors"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            <span className="hidden sm:inline">Contactar</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-[#2c7a7b] to-[#3b82f6]">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Cuidado profesional para tus pies</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Servicios especializados de podología y estética para mantener tus pies saludables y hermosos. 
              Atención personalizada con la comodidad del servicio a domicilio.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a 
                href="#servicios" 
                className="bg-white text-[#2c7a7b] hover:bg-opacity-90 font-medium py-3 px-6 rounded-md text-center transition-colors"
              >
                Nuestros servicios
              </a>
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2c7a7b] font-medium py-3 px-6 rounded-md flex items-center justify-center transition-colors"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos una amplia gama de tratamientos especializados para el cuidado integral de tus pies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-[#f8f9fa] rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="bg-[#e6fffa] rounded-full p-4 inline-flex mb-6">
                  <Footprints className="h-8 w-8 text-[#2c7a7b]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 px-4 bg-[#f8f9fa]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">¿Por qué elegirnos?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nos distinguimos por ofrecer un servicio de calidad superior con atención personalizada
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="bg-[#e6fffa] rounded-full p-4 inline-flex mb-4">
                  <div className="text-[#2c7a7b]">{benefit.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {benefit.text.split(' ').slice(0, 2).join(' ')}
                </h3>
                <p className="text-gray-600">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Home Service Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-gradient-to-r from-[#2c7a7b] to-[#3b82f6] rounded-lg overflow-hidden shadow-md">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 md:p-12 text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Servicio a Domicilio</h2>
                <p className="text-xl text-white/90 mb-8">
                  Disfruta de todos nuestros tratamientos en la comodidad de tu hogar. Nos desplazamos con todo el 
                  equipamiento necesario para brindarte una experiencia profesional sin que tengas que salir de casa.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="bg-white/20 rounded-full p-2 mr-4">
                      <Home className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-lg text-white">Comodidad y privacidad garantizada</p>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-white/20 rounded-full p-2 mr-4">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-lg text-white">Horarios flexibles adaptados a ti</p>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-white/20 rounded-full p-2 mr-4">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-lg text-white">Servicio en toda la ciudad</p>
                  </div>
                </div>
                <a 
                  href={whatsappLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-8 inline-block bg-white text-[#2c7a7b] hover:bg-opacity-90 font-medium py-3 px-6 rounded-md flex items-center transition-colors"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Agendar visita a domicilio
                </a>
              </div>
              <div className="md:w-1/2 bg-[#2c7a7b] flex items-center justify-center p-12">
                <div className="relative w-full max-w-md aspect-square">
                  <div className="absolute inset-0 bg-white/10 rounded-full"></div>
                  <div className="absolute inset-4 bg-white/20 rounded-full"></div>
                  <div className="absolute inset-8 bg-white/30 rounded-full"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Footprints className="h-24 w-24 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-20 px-4 bg-[#f8f9fa]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Lo que dicen nuestros clientes</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="bg-[#e6fffa] rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <span className="text-[#2c7a7b] font-semibold">{testimonial.name.charAt(0)}</span>
                  </div>
                  <span className="font-medium text-gray-800">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 bg-gradient-to-r from-[#2c7a7b] to-[#3b82f6] text-white">
        <div className="container mx-auto max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para cuidar tus pies?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Contáctanos ahora por WhatsApp y agenda tu cita. Responderemos a todas tus consultas y te brindaremos 
            la mejor atención personalizada.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-2xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="bg-white/20 rounded-full p-4 mb-6">
                <MessageCircle className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Contacto directo</h3>
              <p className="text-white/80 mb-8">
                Estamos disponibles para atenderte y resolver todas tus dudas
              </p>
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-md inline-flex items-center text-lg transition-colors w-full justify-center mb-4"
              >
                <MessageCircle className="h-6 w-6 mr-3" />
                Contactar por WhatsApp
              </a>
              <a 
                href={`tel:+${whatsappNumber}`} 
                className="bg-white text-[#2c7a7b] hover:bg-opacity-90 font-bold py-4 px-8 rounded-md inline-flex items-center text-lg transition-colors w-full justify-center"
              >
                <Phone className="h-6 w-6 mr-3" />
                Llamar ahora
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-6 md:mb-0">
              <Footprints className="h-8 w-8 text-[#4fd1c5]" />
              <h2 className="ml-2 text-xl font-bold text-white">PodoEstetica</h2>
            </div>
            <div className="flex flex-col md:flex-row md:space-x-8 items-center">
              <a href="#servicios" className="mb-3 md:mb-0 hover:text-white transition-colors">Servicios</a>
              <a href="#beneficios" className="mb-3 md:mb-0 hover:text-white transition-colors">Beneficios</a>
              <a href="#testimonios" className="mb-3 md:mb-0 hover:text-white transition-colors">Testimonios</a>
              <a href="#contacto" className="mb-3 md:mb-0 hover:text-white transition-colors">Contacto</a>
            </div>
          </div>
          <hr className="border-gray-700 my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="mt-4 md:mt-0">
      Diseñado por{' '}
      <a
        href="https://Magxor.short.gy/magxor"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#4fd1c5]"
      >
        Magxor
      </a>
    </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;