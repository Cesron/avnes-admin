import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { loginAction } from "../_lib/login.action";
import { type LoginFormData, loginSchema } from "../_lib/login.schema";

export function useLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit(data: LoginFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => loginAction(data), {
      loading: "Iniciando sesión…",
      success: "Sesión iniciada",
    });
    setLoading(false);
    if (!saved) return;

    router.push("/dashboard");
  }

  return { form, onSubmit, showPassword, setShowPassword, loading };
}
