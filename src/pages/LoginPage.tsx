import { LoginForm } from "@/features/auth/LoginForm";
import { Toast } from "@/shared/ui";
import { useToast } from "@/shared/ui/toast";
import { APP_FULL_NAME, APP_MARK, APP_NAME } from "@/shared/config/brand";

export function LoginPage() {
  const { toast } = useToast();
  return (
    <main className="login-surface flex min-h-dvh flex-col items-center justify-center px-4 py-20 sm:px-6">
      <div className="w-full max-w-[400px]">
        <header className="mb-6 text-center"><span className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl border border-indigo-100 bg-white p-2"><img src="/brand/sechenov-tree.svg" alt="Сеченовский университет — дерево и ДНК" width="48" height="48" className="size-12 object-contain" /></span><p className="text-xs font-semibold tracking-wide text-muted-foreground">{APP_MARK}</p><p className="mt-2 text-lg font-semibold tracking-tight">{APP_NAME}</p></header>
        <LoginForm />
        <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">{APP_FULL_NAME}</p>
      </div>
      <Toast message={toast} />
    </main>
  );
}
