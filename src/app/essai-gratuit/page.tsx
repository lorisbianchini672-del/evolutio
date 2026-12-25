import { redirect } from "next/navigation";

// L'ancien parcours d'essai n'était relié à rien : on envoie vers la vraie inscription.
export default function EssaiPage() {
  redirect("/commencer");
}
