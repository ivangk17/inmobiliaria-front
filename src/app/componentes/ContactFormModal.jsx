import Modal from "./Modal";
import FormField from "./FormField";
import Button from "./Button";

export default function ContactFormModal({
  isOpen,
  onClose,
  contactForm,
  handleContactChange,
  handleContactSubmit,
  loading,
  status,
  propiedad, // ← AGREGAR ESTA PROP
}) {
  // Función para detectar si es un mensaje de éxito
  const isSuccessMessage = (message) => {
    if (!message) return false;
    const lowerMessage = message.toLowerCase();
    return lowerMessage.includes("éxito") || 
           lowerMessage.includes("exito") || 
           lowerMessage.includes("exitosamente") || 
           lowerMessage.includes("enviado") ||
           lowerMessage.includes("success");
  };

  const isSuccess = isSuccessMessage(status);

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnBackdropClick={false}>
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-t-lg -m-6 mb-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              🏠 ¡Estás interesado en esta propiedad!
            </h2>
            {/* AGREGAR: Mostrar info de la propiedad */}
            {propiedad && (
              <div className="bg-white p-3 rounded-lg border border-blue-200 mb-2">
                <p className="text-sm font-semibold text-blue-800">
                  📍 {propiedad.titulo}
                </p>
                <p className="text-xs text-blue-600">
                  💰 {propiedad.precioARG ? `$${propiedad.precioARG.toLocaleString()} ARS` : 
                       propiedad.precioDOL ? `U$S ${propiedad.precioDOL.toLocaleString()}` :
                       propiedad.precio ? `$${propiedad.precio.toLocaleString()}` : 'Consultar'} | 
                  📋 {propiedad.tipo}
                </p>
              </div>
            )}
            <p className="text-gray-600">
              Completa tus datos y nos pondremos en contacto contigo lo antes posible
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-white rounded-full"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>¿Por qué necesitamos tus datos?</strong><br />
                Para brindarte información personalizada y programar una visita si lo deseas.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleContactSubmit} className="space-y-5">
          <FormField
            label="👤 Nombre completo"
            name="nombre"
            placeholder="Ej: Juan Pérez"
            value={contactForm.nombre}
            onChange={handleContactChange}
            className="transition-all duration-200 focus:scale-105"
            required
          />
          
          <FormField
            label="📧 Correo electrónico"
            name="email"
            type="email"
            placeholder="Ej: juan.perez@email.com"
            value={contactForm.email}
            onChange={handleContactChange}
            className="transition-all duration-200 focus:scale-105"
            required
          />
          
          <FormField
            label="📱 Teléfono"
            name="telefono"
            type="tel"
            placeholder="Ej: +54 11 1234-5678"
            value={contactForm.telefono}
            onChange={handleContactChange}
            className="transition-all duration-200 focus:scale-105"
            required
          />
          
          <FormField
            label="💬 Mensaje (opcional)"
            name="mensaje"
            type="textarea"
            placeholder="Déjanos tu consulta o comentario sobre esta propiedad..."
            value={contactForm.mensaje}
            onChange={handleContactChange}
            className="transition-all duration-200 focus:scale-105"
            rows={3}
          />

          <div className="mt-8 flex flex-col sm:flex-row justify-end gap-3">
            <Button
              type="button"
              onClick={onClose}
              variant="secondary"
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 transition-all duration-200 hover:scale-105"
            >
              ❌ Cancelar
            </Button>
            <Button 
              type="submit"
              disabled={loading || !contactForm.nombre || !contactForm.email || !contactForm.telefono}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white transition-all duration-200 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "📤 Enviando..." : "🚀 Enviar consulta"}
            </Button>
          </div>
        </form>
      </div>

      {status && (
        <div className={`mt-6 p-4 rounded-lg border animate-fade-in ${
          isSuccess
            ? "bg-green-50 border-green-200 text-green-800" 
            : "bg-red-50 border-red-200 text-red-800"
        }`}>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              {isSuccess ? (
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium flex items-center gap-2">
                {isSuccess ? "✅" : "❌"} {status}
              </p>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}