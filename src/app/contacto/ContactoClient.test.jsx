import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactoClient from "./ContactoClient";
import { enviarMensaje } from "./services/contactoService";

vi.mock("./services/contactoService", () => ({
  enviarMensaje: vi.fn(),
}));

// sweetalert2 abre diálogos reales; en el test solo importa que se llame
vi.mock("sweetalert2", () => ({
  default: { fire: vi.fn().mockResolvedValue({ isConfirmed: true }) },
}));

const completarFormulario = async (user, datos = {}) => {
  const valores = {
    "Nombre completo": "Juan Pérez",
    Email: "juan@example.com",
    Teléfono: "1112345678",
    "¿En qué podemos ayudarte?": "Busco un 2 ambientes en San Fernando",
    ...datos,
  };
  for (const [label, valor] of Object.entries(valores)) {
    if (valor === "") continue;
    await user.type(screen.getByLabelText(label), valor);
  }
};

describe("formulario de contacto", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("cada campo está asociado a su etiqueta y es obligatorio", () => {
    render(<ContactoClient />);

    for (const label of [
      "Nombre completo",
      "Email",
      "Teléfono",
      "¿En qué podemos ayudarte?",
    ]) {
      const campo = screen.getByLabelText(label);
      expect(campo).toBeInTheDocument();
      expect(campo).toBeRequired();
    }

    // El navegador valida el formato de email por tipo de campo
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
  });

  test("no envía si falta un campo obligatorio", async () => {
    const user = userEvent.setup();
    render(<ContactoClient />);

    await completarFormulario(user, { Email: "" });
    await user.click(screen.getByRole("button", { name: /enviar consulta/i }));

    expect(enviarMensaje).not.toHaveBeenCalled();
  });

  test("no envía si el email tiene formato inválido", async () => {
    const user = userEvent.setup();
    render(<ContactoClient />);

    await completarFormulario(user, { Email: "juan-arroba-example" });
    await user.click(screen.getByRole("button", { name: /enviar consulta/i }));

    expect(enviarMensaje).not.toHaveBeenCalled();
  });

  test("envía los datos al servicio cuando el formulario es válido", async () => {
    const user = userEvent.setup();
    enviarMensaje.mockResolvedValue("Mensaje enviado con éxito");
    render(<ContactoClient />);

    await completarFormulario(user);
    await user.click(screen.getByRole("button", { name: /enviar consulta/i }));

    await waitFor(() => expect(enviarMensaje).toHaveBeenCalledTimes(1));
    expect(enviarMensaje).toHaveBeenCalledWith({
      name: "Juan Pérez",
      email: "juan@example.com",
      telefono: "1112345678",
      message: "Busco un 2 ambientes en San Fernando",
    });
  });

  test("muestra el error del backend si el envío falla", async () => {
    const user = userEvent.setup();
    enviarMensaje.mockRejectedValue(new Error("El servicio no está disponible"));
    render(<ContactoClient />);

    await completarFormulario(user);
    await user.click(screen.getByRole("button", { name: /enviar consulta/i }));

    expect(await screen.findByText("El servicio no está disponible")).toBeInTheDocument();
  });
});
