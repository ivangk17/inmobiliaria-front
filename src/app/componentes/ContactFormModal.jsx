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
  propiedad,
}) {
  const isSuccess = status
    ? /éxito|exito|exitosamente|enviado|success/i.test(status)
    : false;

  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnBackdropClick={false}>
      {/* Header */}
      <div className="flex justify-between items-start mb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#1c1917] mb-1">
            Consultar propiedad
          </h2>
          {propiedad && (
            <p className="font-body text-sm text-[#78716c]">
              {propiedad.titulo} — {propiedad.ubicacion}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-[#78716c] hover:text-[#1c1917] transition-colors p-1 -mr-1 -mt-1"
          aria-label="Cerrar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="font-body text-xs text-[#78716c] mb-5 leading-relaxed">
        Completá tus datos y nos ponemos en contacto a la brevedad para coordinar una visita o ampliar información.
      </p>

      <form onSubmit={handleContactSubmit} className="space-y-4">
        <FormField
          label="Nombre completo"
          name="nombre"
          placeholder="Ej: Juan Pérez"
          value={contactForm.nombre}
          onChange={handleContactChange}
          required
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          placeholder="Ej: juan@email.com"
          value={contactForm.email}
          onChange={handleContactChange}
          required
        />
        <FormField
          label="Teléfono"
          name="telefono"
          type="tel"
          placeholder="Ej: +54 11 1234-5678"
          value={contactForm.telefono}
          onChange={handleContactChange}
          required
        />
        <FormField
          label="Mensaje (opcional)"
          name="mensaje"
          type="textarea"
          placeholder="Dejanos tu consulta sobre esta propiedad..."
          value={contactForm.mensaje}
          onChange={handleContactChange}
          rows={3}
        />

        <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
          <Button
            type="button"
            onClick={onClose}
            variant="secondary"
            className="text-sm px-5 py-2.5"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={loading || !contactForm.nombre || !contactForm.email || !contactForm.telefono}
            variant="primary"
            className="text-sm px-5 py-2.5"
          >
            {loading ? "Enviando..." : "Enviar consulta"}
          </Button>
        </div>
      </form>

      {status && (
        <div
          className={`mt-5 p-3 rounded font-body text-sm border ${
            isSuccess
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {status}
        </div>
      )}
    </Modal>
  );
}
