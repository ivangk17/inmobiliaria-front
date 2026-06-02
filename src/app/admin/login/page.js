"use client";

import Link from "next/link";

// Hooks
import { useLogin } from "./hooks/useLogin";
import { useFormValidation } from "./hooks/useFormValidation";

// Componentes
import LoadingAndError from "@/app/componentes/LoadingAndError";
import FormField from "@/app/componentes/FormField";
import Button from "@/app/componentes/Button";
import Image from "next/image";

export default function LoginPage() {
  const { formData, error, loading, token, isLoading, handleChange, handleSubmit } = useLogin();
  const { errors, validateForm } = useFormValidation();

  if (isLoading) return <LoadingAndError loading={true} loadingClassName="text-center py-12" />;
  if (token) return null;

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-12 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(70% 90% at 85% 10%, rgba(31,111,168,.32), transparent 58%), linear-gradient(120deg, #22405d 0%, #1a2e44 50%, #0f1e2e 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,.03) 0, rgba(255,255,255,.03) 1px, transparent 0, transparent 26px)",
        }}
      />

      <div className="relative bg-white rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,.35)] max-w-md w-full p-10">
        <div className="flex justify-center mb-6">
          <Image
            src="/logo-trim.png"
            alt="Fiore j. Folino Propiedades"
            width={220}
            height={60}
            className="h-14 w-auto"
            priority
          />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#1c1917] text-center mb-1">
          Panel de administración
        </h1>
        <p className="font-body text-sm text-[#78716c] text-center mb-7">
          Ingresá con tus credenciales para gestionar las propiedades.
        </p>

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
          <Button type="submit" disabled={loading} className="w-full btn-primary justify-center py-3">
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link href="/" className="font-body text-sm text-[#78716c] hover:text-[#1f6fa8] transition-colors">
            ← Volver al sitio
          </Link>
        </div>
      </div>
    </section>
  );
}
