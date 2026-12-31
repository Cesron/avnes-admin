"use client";

import { useState } from "react";
import { createAuthClient } from "better-auth/react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RecoveryPage } from "../_components/recovery-page";

const authClient = createAuthClient({});

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await authClient.signUp.email({
      email,
      password,
      name,
    });

    if (error) {
      setMessage(
        "No se pudo crear la cuenta. Revisa los datos e inténtalo de nuevo.",
      );
    } else {
      setMessage("Cuenta creada.");
    }
  };

  return (
    <RecoveryPage title="Crear cuenta">
      <form className="space-y-4" onSubmit={handleSignUp}>
        <Field className="gap-2">
          <FieldLabel htmlFor="sign-up-name">Nombre</FieldLabel>
          <Input
            id="sign-up-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Field>
        <Field className="gap-2">
          <FieldLabel htmlFor="sign-up-email">Correo electrónico</FieldLabel>
          <Input
            id="sign-up-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
        <Field className="gap-2">
          <FieldLabel htmlFor="sign-up-password">Contraseña</FieldLabel>
          <Input
            id="sign-up-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Field>
        <output className="block text-sm empty:hidden">{message}</output>
        <Button type="submit" className="w-full">
          Crear cuenta
        </Button>
      </form>
    </RecoveryPage>
  );
}
