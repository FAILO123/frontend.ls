import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/auth.service";

export const useSignup = () => {
  return useMutation({
    mutationFn: (data: any) => {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
      };
      return authService.signup(payload);
    },
    onSuccess: () => {
      alert("Cuenta creada correctamente. Ahora inicia sesión.");
      window.location.href = "/login";
    },
    onError: (error: any) => {
      const message = error.response?.data?.message;
      alert(Array.isArray(message) ? message.join("\n") : message || "Hubo un error al crear la cuenta");
    },
  });
};
