import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "./GoogleIcon";
import { returnToSearch } from "@/lib/authReturnTo";

// Small pieces the auth pages share.

export function AuthError({ children }) {
  if (!children) return null;
  return (
    <div role="alert" className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
      {children}
    </div>
  );
}

export function SubmitButton({ busy, busyLabel, children, ...props }) {
  return (
    <Button type="submit" className="h-12 w-full font-medium" disabled={busy} {...props}>
      {busy ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export function GoogleButton({ returnTo, onError }) {
  const [loading, setLoading] = useState(false);

  function handleGoogleClick() {
    onError?.("");

    if (!GOOGLE_CLIENT_ID) {
      onError?.("VITE_GOOGLE_CLIENT_ID não está configurado.");
      return;
    }

    setLoading(true);

    try {
      const redirectUri = `${window.location.origin}/login`;
      const statePayload = btoa(JSON.stringify({ returnTo: returnTo || "/" }));

      const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      authUrl.searchParams.set("client_id", GOOGLE_CLIENT_ID);
      authUrl.searchParams.set("redirect_uri", redirectUri);
      authUrl.searchParams.set("response_type", "token");
      authUrl.searchParams.set("scope", "openid email profile");
      authUrl.searchParams.set("state", statePayload);
      authUrl.searchParams.set("prompt", "select_account");

      window.location.href = authUrl.toString();
    } catch (err) {
      setLoading(false);
      onError?.(err?.message || "Não foi possível entrar com o Google.");
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="mb-6 h-12 w-full text-sm font-medium"
      disabled={loading}
      onClick={handleGoogleClick}
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          Redirecionando para o Google...
        </>
      ) : (
        <>
          <GoogleIcon className="mr-2 h-5 w-5" />
          Continuar com Google
        </>
      )}
    </Button>
  );
}

export function OrDivider() {
  return (
    <div className="relative mb-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-card px-3 text-muted-foreground">ou</span>
      </div>
    </div>
  );
}

// A link between auth screens that carries the way back (?returnTo=) along.
export function AuthLink({ to, returnTo, className = "font-medium text-primary hover:underline", children }) {
  return (
    <Link to={to} search={returnToSearch(returnTo)} className={className}>
      {children}
    </Link>
  );
}