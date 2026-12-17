"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { forgetToken, saveToken } from "@/lib/espace-device";

/** Garde le lien de l'espace sur l'appareil, pour que le client reste connecté. */
export function RememberDevice({ token }: { token: string }) {
  useEffect(() => {
    if (token !== "demo") saveToken(token);
  }, [token]);
  return null;
}

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="esp-logout"
      onClick={() => {
        forgetToken();
        router.push("/mon-espace");
      }}
    >
      Se déconnecter
    </button>
  );
}
