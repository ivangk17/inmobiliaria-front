"use client";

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
      <main>
        <section className="text-gray-600 relative">
          <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
            {/* Sección del Mapa y Datos de Contacto */}
            <ContactInfo />

            {/* Formulario de Contacto */}
            <div className="lg:w-2/5 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 px-8 mt-8 md:mt-0">
              <SectionHeader
                title="Contáctanos"
                subtitle="Envíanos un mensaje y te responderemos lo antes posible."
                className="mb-5"
              />
              <form onSubmit={handleSubmit} className="space-y-4">
                <FormField
                  label="Nombre"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <FormField
                  label="Teléfono"
                  name="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                />
                <FormField
                  label="Mensaje"
                  name="message"
                  type="textarea"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? "Enviando..." : "Enviar"}
                </Button>
                {status && (
                  <p className="text-xs text-gray-500 mt-3">{status}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}