"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/ui/Toast";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { SignOut } from "@phosphor-icons/react";

/**
 * Logout button — Client Component.
 * Calls supabase.auth.signOut() then redirects to the landing page.
 */
export default function LogoutButton() {
  const router = useRouter();
  const { showToast } = useToast();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setLoading(false);

    if (error) {
      showToast("Failed to sign out. Please try again.", "error");
      return;
    }

    // Clear the router cache and go home
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      aria-label="Sign out"
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-muted))] hover:text-white hover:border-white/20 text-sm transition-all duration-200 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? <LoadingSpinner size={14} /> : <SignOut size={16} />}
      {loading ? "Signing out..." : "Logout"}
    </button>
  );
}
