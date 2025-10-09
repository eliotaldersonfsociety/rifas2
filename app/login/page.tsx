"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/app/actions/auth";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, Lock, ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const formData = new FormData();
    formData.set("username", username);
    formData.set("password", password);

    startTransition(async () => {
      const result = await loginAction(formData);
      if (result && "error" in result && result.error) {
        setError(result.error);
      } else if (result && "success" in result && result.success) {
        router.push("/dashboard");
      }
    });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen">
      {/* Fondo degradado */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-black to-blue-800 pointer-events-none" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.2)_0,rgba(255,255,255,0.2)_1px,transparent_2px,transparent_20px)] mix-blend-overlay opacity-50 pointer-events-none" />

      {/* Tarjeta de login */}
      <Card className="relative z-10 w-full max-w-md bg-white/10 border-yellow-200 shadow-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/4fantasticos.png"
              alt="Dashboard"
              width={200}
              height={60}
              className="mb-6"
            />
          </div>
          <CardTitle className="text-2xl font-bold text-violet-600">Iniciar Sesión</CardTitle>
          <CardDescription className="text-white">
            Ingresa tus credenciales para acceder al dashboard
          </CardDescription>
        </CardHeader>

        <CardContent>
          {/* Botón para regresar al inicio */}
          <Button
            type="button"
            variant="outline"
            className="mb-4 w-full text-gray-800 bg-gray-200 hover:bg-gray-300 flex items-center justify-center gap-2"
            onClick={() => router.push("/")}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Inicio
          </Button>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-white">
                Usuario
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-violet-600" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Ingresa tu usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  required
                  disabled={isPending}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">
                Contraseña
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-violet-600" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
                  required
                  disabled={isPending}
                />
              </div>
            </div>

            {error && (
              <Alert className="bg-red-50 border-red-200">
                <AlertDescription className="text-red-700">{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-violet-600 hover:bg-blue-700"
              disabled={isPending}
            >
              {isPending ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
