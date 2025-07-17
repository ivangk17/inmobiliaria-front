"use client";

import Link from "next/link";

// Hooks
import { useContacto } from "./hooks/useContacto";

// Componentes
import SectionHeader from "@/app/componentes/SectionHeader.jsx";
import FormField from "@/app/componentes/FormField.jsx";
import Button from "@/app/componentes/Button.jsx";
import ContactInfo from "@/app/componentes/ContactInfo.jsx";

export default function ContactoPage() {
  const { formData, loading, status, handleChange, handleSubmit } = useContacto();

  return (
    <>
      {/* ...existing code... */}

      <main itemScope itemType="https://schema.org/WebPage">
        {/* ...existing code... */}

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              🏠 ¿Buscas Tu Hogar Ideal en Buenos Aires?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Con más de 20 años de experiencia, somos expertos en el mercado inmobiliario de San Fernando y alrededores
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🏘️</div>
                <h3 className="font-semibold mb-1">Amplio Catálogo</h3>
                <p className="text-blue-100 text-sm">Casas, departamentos y terrenos</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🤝</div>
                <h3 className="font-semibold mb-1">Asesoramiento Personalizado</h3>
                <p className="text-blue-100 text-sm">Te acompañamos en todo el proceso</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💰</div>
                <h3 className="font-semibold mb-1">Mejores Precios</h3>
                <p className="text-blue-100 text-sm">Oportunidades exclusivas</p>
              </div>
            </div>

            <Link 
              href="/propiedades"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg hover:shadow-xl"
            >
              🔍 Ver Propiedades Disponibles
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}