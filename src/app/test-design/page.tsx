import { redirect } from "next/navigation";

// La page test est devenue l'accueil.
export default function TestDesignPage() {
  redirect("/");
}
