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
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} closeOnBackdropClick={false}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">
          Contactar por esta propiedad
        </h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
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
      <div className="space-y-4">
        <FormField
          label="Nombre"
          name="nombre"
          placeholder="Tu nombre"
          value={contactForm.nombre}
          onChange={handleContactChange}
        />
        <FormField
          label="Correo Electrónico"
          name="email"
          type="email"
          placeholder="Tu correo electrónico"
          value={contactForm.email}
          onChange={handleContactChange}
        />
        <FormField
          label="Teléfono"
          name="telefono"
          type="tel"
          placeholder="Tu teléfono"
          value={contactForm.telefono}
          onChange={handleContactChange}
        />
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button
          onClick={onClose}
          variant="secondary"
          className="bg-red-600 hover:bg-red-700 text-white"
        >
          Cancelar
        </Button>
        <Button onClick={handleContactSubmit} disabled={loading}>
          {loading ? "Enviando..." : "Enviar"}
        </Button>
      </div>
      {status && (
        <p
          className={`mt-4 text-center text-sm ${
            status.includes("éxito") ? "text-green-600" : "text-red-600"
          }`}
        >
          {status}
        </p>
      )}
    </Modal>
  );
}