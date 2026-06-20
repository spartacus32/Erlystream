import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/shared/login-form";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card/60 p-8 shadow-2xl backdrop-blur-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold">Bon retour</h1>
          <p className="mt-1 text-sm text-muted-foreground">Connectez-vous pour continuer</p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
