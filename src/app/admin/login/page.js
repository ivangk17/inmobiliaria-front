"use client";

// Hooks
import { useLogin } from "./hooks/useLogin";
import { useFormValidation } from "./hooks/useFormValidation";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import FormField from "@/app/componentes/FormField";
import Button from "@/app/componentes/Button";

export default function LoginPage() {
  const { formData, error, loading, token, isLoading, handleChange, handleSubmit } = useLogin();
  const { errors, validateForm } = useFormValidation();

  if (isLoading) return <LoadingAndError loading={true} loadingClassName="text-center py-12" />;
  if (token) return null;

  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center py-12">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Iniciar Sesión - Admin
        </h1>
        <form onSubmit={(e) => handleSubmit(e, validateForm)} className="space-y-4">
          <FormField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            error={errors.email}
          />
          <FormField
            label="Contraseña"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            error={errors.password}
          />
          <LoadingAndError error={error} errorClassName="text-red-600 text-sm text-center" />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </Button>
        </form>
      </div>
    </section>
  );
}