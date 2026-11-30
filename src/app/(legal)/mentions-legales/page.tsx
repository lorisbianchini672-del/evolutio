import type { Metadata } from "next";
import { APP_NAME } from "@/lib/config";
import { legalInfo } from "@/lib/legal";

export const metadata: Metadata = { title: "Mentions légales" };

export default function LegalNoticePage() {
  const l = legalInfo();
  return (
    <article>
      <h1>Mentions légales</h1>
      <p className="legal-date">Dernière mise à jour : {l.updated}</p>

      <h2>Éditeur du site</h2>
      <p>
        Le site et le service {APP_NAME} sont édités par {l.name}, {l.form}.
        <br />
        Adresse : {l.address}
        <br />
        Immatriculation : {l.registration}
        <br />
        TVA : {l.vat}
        <br />
        Contact : {l.email} · {l.phone}
      </p>

      <h2>Directeur de la publication</h2>
      <p>{l.director}</p>

      <h2>Hébergement</h2>
      <p>{l.host}</p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, la marque, le logo, les visuels et le code du site sont la propriété de l&apos;éditeur, sauf mention
        contraire. Toute reproduction sans autorisation écrite est interdite. Les avis Google affichés à titre d&apos;exemple
        sont fictifs.
      </p>

      <h2>Indépendance vis-à-vis de Google</h2>
      <p>
        {APP_NAME} est un service indépendant. Il n&apos;est ni édité, ni approuvé, ni sponsorisé par Google. Google et Google
        Business Profile sont des marques de Google LLC.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données personnelles est décrit dans la <a href="/confidentialite">politique de confidentialité</a>.
      </p>
    </article>
  );
}
