"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, PenLine } from "lucide-react";
import { toast } from "sonner";
import { PopConfirm } from "@/components/ui/PopConfirm";
import { deleteCurrentUserAccount, logout } from "@/services/auth";

type DashboardHeaderProps = {
  activeItem?: "journals" | "write";
  onLogoClick?: () => void;
  onWriteJournal?: () => void;
};

export function DashboardHeader({
  activeItem,
  onLogoClick,
  onWriteJournal,
}: DashboardHeaderProps) {
  const router = useRouter();
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  useEffect(() => {
    if (!isProfileOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!profileMenuRef.current?.contains(event.target as Node)) {
        setIsProfileOpen(false);
        setIsDeleteConfirmOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        setIsDeleteConfirmOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isProfileOpen]);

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
    <>
      <header className="pointer-events-none fixed left-0 top-0 z-50 w-full bg-gradient-to-b from-warm-bg via-warm-bg/90 to-transparent px-4 pb-3 pt-4 sm:px-6 md:px-8 md:pt-6">
        <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-warm-border bg-warm-bg/90 px-3 py-2.5 shadow-[0_18px_60px_rgba(58,58,46,0.08)] backdrop-blur-xl sm:px-4 md:px-5">
          <Link
            href="/dashboard"
            onClick={() => onLogoClick?.()}
            className="flex min-h-11 items-center gap-3 text-warm-ink transition-colors hover:text-warm-accent"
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
            className="hidden items-center gap-1 rounded-full border border-warm-border bg-warm-paper/70 p-1 text-sm font-medium text-warm-ink/70 md:flex"
            aria-label="Navigasi dashboard"
          >
            <button
              type="button"
              onClick={handleWriteJournal}
              className={`min-h-10 rounded-full px-4 py-2 transition-colors ${
                activeItem === "write"
                  ? "bg-warm-bg text-warm-ink shadow-[0_2px_10px_rgba(58,58,46,0.06)]"
                  : "hover:bg-warm-bg/80 hover:text-warm-ink"
              }`}
            >
              Tulis Jurnal
            </button>
            <button
              type="button"
              onClick={() => router.push("/dashboard/journals")}
              className={`min-h-10 rounded-full px-4 py-2 transition-colors ${
                activeItem === "journals"
                  ? "bg-warm-bg text-warm-ink shadow-[0_2px_10px_rgba(58,58,46,0.06)]"
                  : "hover:bg-warm-bg/80 hover:text-warm-ink"
              }`}
            >
              Perjalanan
            </button>
          </nav>

          <div ref={profileMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setIsProfileOpen((value) => {
                  const next = !value;
                  if (!next) {
                    setIsDeleteConfirmOpen(false);
                  }
                  return next;
                });
              }}
              aria-expanded={isProfileOpen}
              aria-haspopup="menu"
              aria-label="Buka menu profil"
              className="min-h-11 shrink-0 rounded-full bg-warm-ink px-4 py-2.5 text-sm font-semibold text-warm-bg transition-all hover:-translate-y-0.5 hover:bg-warm-accent focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-bg sm:px-5"
            >
              Profil
            </button>

            {isProfileOpen ? (
              <div
                role="menu"
                className="absolute right-0 top-14 w-56 rounded-2xl border border-warm-border bg-warm-bg p-2 shadow-[0_20px_60px_rgba(58,58,46,0.14)]"
              >
                <div className="border-b border-warm-border px-4 py-3">
                  <p className="font-serif text-xl font-semibold italic leading-none text-warm-ink">
                    Cermin
                  </p>
                  <p className="mt-1.5 text-xs text-warm-ink/60">
                    Ruang pribadi kamu
                  </p>
                </div>

                <div className="py-1">
                  <button
                    type="button"
                    role="menuitem"
                    disabled={isLoggingOut || isDeletingAccount}
                    onClick={handleLogout}
                    className="flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-medium text-warm-ink/85 transition-colors hover:bg-warm-paper hover:text-warm-ink disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoggingOut ? "Keluar..." : "Keluar"}
                  </button>
                </div>

                <div className="border-t border-warm-border pt-1">
                  <PopConfirm
                    title="Hapus akun permanen?"
                    description="Semua jurnal dan pantulanmu akan dihapus dan tidak dapat dikembalikan."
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
                      className="flex min-h-11 w-full items-center rounded-xl px-4 text-left text-sm font-medium text-[#a63d33] transition-colors hover:bg-[#a63d33]/8 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isDeletingAccount ? "Menghapus akun..." : "Hapus akun"}
                    </button>
                  </PopConfirm>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {/* Quiet floating mobile navigation */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-warm-border bg-warm-bg/92 p-1.5 shadow-[0_14px_40px_rgba(58,58,46,0.14)] backdrop-blur-xl md:hidden"
      >
        <button
          type="button"
          onClick={handleWriteJournal}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
            activeItem === "write"
              ? "bg-warm-ink text-warm-bg"
              : "text-warm-ink/75 hover:bg-warm-paper hover:text-warm-ink"
          }`}
        >
          <PenLine className="size-4" aria-hidden="true" />
          <span>Tulis</span>
        </button>
        <button
          type="button"
          onClick={() => router.push("/dashboard/journals")}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
            activeItem === "journals"
              ? "bg-warm-ink text-warm-bg"
              : "text-warm-ink/75 hover:bg-warm-paper hover:text-warm-ink"
          }`}
        >
          <BookOpen className="size-4" aria-hidden="true" />
          <span>Perjalanan</span>
        </button>
      </nav>
    </>
  );
}
