
"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { GoogleIcon } from "@/components/icons/google";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const errorMessages: Record<string, string> = {
  access_denied: "Google sign-in was cancelled.",
  account_not_linked: "This email already has an account. Sign in with your password instead.",
};

export function GoogleButton() {
  const pathname = usePathname();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");
    if (!error) return;

    window.history.replaceState(null, "", window.location.pathname);
    toast.add({
      type: "error",
      title: errorMessages[error] ?? "Couldn't sign in with Google. Try again.",
    });
  }, []);

  async function signInWithGoogle() {
    setPending(true);
    const { error } = await authClient.signIn
      .social({ provider: "google", callbackURL: "/dashboard", errorCallbackURL: pathname })
      .catch(() => ({ error: { message: "Couldn't reach the server. Try again." } }));
    setPending(false);

    if (error) {
      toast.add({ type: "error", title: error.message ?? "Something went wrong. Try again." });
    }
  }

  return (
    <Button variant="outline" type="button" disabled={pending} onClick={signInWithGoogle}>
      <GoogleIcon />
      Continue with Google
    </Button>
  );
}
