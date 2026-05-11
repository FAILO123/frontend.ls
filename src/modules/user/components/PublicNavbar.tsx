import { useAuthStore } from "@/modules/auth/store/authStore";
import { Button } from "@/components/ui/button";

export function PublicNavbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    document.cookie = "user-role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/85 p-4 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-white">
        <a href="/" className="text-lg font-black uppercase tracking-tight md:text-2xl">
          Hojas de Parra <span className="text-emerald-500">Spitz</span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-bold text-zinc-300 md:flex">
          <a href="/" className="hover:text-emerald-400">Inicio</a>
          <a href="/menu" className="hover:text-emerald-400">Menú</a>
          <a href="/bot" className="hover:text-emerald-400">Bot IA</a>
          <a href="/checkout" className="hover:text-emerald-400">Checkout</a>
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-zinc-300 sm:inline">Hola, <b className="text-white">{user.name}</b></span>
              {(user.role === "admin" || user.role === "superadmin") && (
                <a href="/admin/dashboard" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-black text-zinc-950">Admin</a>
              )}
              <Button variant="outline" size="sm" className="border-zinc-700 text-white hover:bg-zinc-800" onClick={handleLogout}>Salir</Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <a href="/login" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-black text-zinc-950 hover:bg-emerald-400">Login</a>
              <a href="/register" className="hidden rounded-full border border-zinc-700 px-4 py-2 text-sm font-bold text-white hover:bg-zinc-900 sm:inline-flex">Registro</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
