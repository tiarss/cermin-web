import Link from "next/link";
import { AuthErrorSnackbar } from "../modules/AuthErrorSnackbar";
import { AuthShell } from "../modules/AuthShell";
import { LoginForm } from "../modules/LoginForm";

type LoginViewProps = {
  error?: string;
};

export function LoginView({ error }: LoginViewProps) {
  return (
    <>
      <AuthErrorSnackbar error={error} />
      <AuthShell
        footer={
          <>
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-semibold text-warm-accent transition-colors hover:text-warm-ink"
            >
              Daftar di Cermin
            </Link>
          </>
        }
        intro="Selamat kembali"
        title="Masuk ke ruangmu."
      >
        <LoginForm />
      </AuthShell>
    </>
  );
}
