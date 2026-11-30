"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PopConfirm } from "@/components/ui/PopConfirm";
import { deleteCurrentUserAccount, logout } from "@/services/auth";

type DashboardHeaderProps = {
  activeItem?: "journals" | "write";
  onWriteJournal?: () => void;
};

export function DashboardHeader({
  activeItem,
  onWriteJournal,
}: DashboardHeaderProps) {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  async function handleLogout() {
    if (isLoggingOut || isDeletingAccount) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logout();
    } finally {
      window.location.replace("/login");
    }
  }

  async function handleDeleteAccount() {
    if (isDeletingAccount || isLoggingOut) {
      return;
    }

    setIsDeletingAccount(true);

    try {
      await deleteCurrentUserAccount();
      window.location.replace("/login");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal menghapus akun. Silakan coba lagi.";

      toast.error("Akun belum terhapus", {
        description: message,
      });
      setIsDeletingAccount(false);
      setIsDeleteConfirmOpen(false);
    }
  }

  function handleWriteJournal() {
    if (onWriteJournal) {
      onWriteJournal();
      return;
    }

    router.push("/dashboard?mode=mirror");
  }

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 md:px-8 md:pt-6">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-warm-border bg-warm-bg/85 px-3 py-3 shadow-[0_18px_60px_rgba(58,58,46,0.08)] backdrop-blur-xl sm:px-4 md:px-5">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 text-warm-ink transition-colors hover:text-warm-accent"
          aria-label="Cermin dashboard"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-warm-ink font-serif text-xl font-semibold italic text-warm-bg">
            C
          </span>
          <span className="font-serif text-2xl font-semibold italic leading-none">
            Cermin
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-warm-border bg-warm-paper/70 p-1 text-sm font-medium text-warm-ink/65 md:flex"
          aria-label="Navigasi dashboard"
        >
          <button
            type="button"
            onClick={handleWriteJournal}
            className={`rounded-full px-4 py-2 transition-colors ${
              activeItem === "write"
                ? "bg-warm-bg text-warm-ink"
                : "hover:bg-warm-bg hover:text-warm-ink"
            }`}
          >
            Tulis Jurnal
          </button>
          <button
            type="button"
            onClick={() => router.push("/dashboard/journals")}
            className={`rounded-full px-4 py-2 transition-colors ${
              activeItem === "journals"
                ? "bg-warm-bg text-warm-ink"
                : "hover:bg-warm-bg hover:text-warm-ink"
            }`}
          >
            Lihat Journal
          </button>
        </nav>

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsProfileOpen((value) => !value)}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            aria-label="Buka menu profile"
            className="shrink-0 rounded-full bg-warm-ink px-4 py-3 text-sm font-semibold text-warm-bg transition-transform hover:-translate-y-0.5 hover:bg-warm-accent focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-bg sm:px-5"
          >
            Profile
          </button>

          {isProfileOpen ? (
            <div
              role="menu"
              className="absolute right-0 top-14 w-52 rounded-2xl border border-warm-border bg-warm-bg p-2 shadow-[0_18px_60px_rgba(58,58,46,0.12)]"
            >
              <div className="border-b border-warm-border px-4 py-3">
                <p className="font-serif text-xl font-semibold italic leading-none text-warm-ink">
                  Cermin
                </p>
                <p className="mt-1 text-xs text-warm-ink/45">Akun personal</p>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-semibold text-warm-ink/70 transition-colors hover:bg-warm-paper hover:text-warm-ink"
              >
                Profile
              </button>
              <PopConfirm
                title="Hapus akun?"
                description="Akun dan data jurnal kamu akan dihapus permanen."
                confirmLabel={isDeletingAccount ? "Menghapus..." : "Hapus"}
                cancelLabel="Batal"
                disabled={isDeletingAccount || isLoggingOut}
                open={isDeleteConfirmOpen}
                onOpenChange={setIsDeleteConfirmOpen}
                onConfirm={handleDeleteAccount}
              >
                <button
                  type="button"
                  role="menuitem"
                  disabled={isDeletingAccount || isLoggingOut}
                  className="flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDeletingAccount ? "Menghapus akun..." : "Delete account"}
                </button>
              </PopConfirm>
              <button
                type="button"
                role="menuitem"
                disabled={isLoggingOut || isDeletingAccount}
                onClick={handleLogout}
                className="flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoggingOut ? "Keluar..." : "Logout"}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
