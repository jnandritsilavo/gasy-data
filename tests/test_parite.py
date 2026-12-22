"""Les résultats Python doivent être identiques aux résultats JavaScript (test/attendu.json)."""
import json
import os
import unittest

import gasy_data as G

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(RACINE, "test", "attendu.json"), encoding="utf-8") as f:
    A = json.load(f)

TELEPHONES = ["034 12 345 67", "+261 34 12 345 67", "00261341234567", "341234567",
              "+261 (0)32 11 222 33", "033.12.345.67", "0351234567", "037 99 000 11", "038-55-444-33",
              "039 12 345 67", "020 22 123 45", "0361234567", "+33612345678", "12345", "", "abc"]


class Parite(unittest.TestCase):
    def test_empreintes_et_hasard(self):
        for texte, h in A["empreintes"]:
            self.assertEqual(G.empreinte(texte), h, texte)
        for graine, suite in A["hasard"]:
            hasard = G.aleatoire(graine)
            self.assertEqual([hasard() for _ in suite], suite, graine)

    def test_telephones(self):
        for saisie, attendu in zip(TELEPHONES, A["telephones"]):
            self.assertEqual(G.analyser_telephone(saisie), attendu, saisie)

    def test_personnes(self):
        for graine, liste in A["personnes"].items():
            g = int(graine) if graine.isdigit() else graine
            self.assertEqual(G.faux_personnes(len(liste), g), liste, graine)

    def test_methodes(self):
        g = G.creer_generateur("méthodes")
        obtenu = {
            "sexe": g.sexe(), "prenomM": g.prenom("M"), "prenomF": g.prenom("F"), "prenom": g.prenom(),
            "nom": g.nom(), "nomComplet": g.nom_complet(), "telephone": g.telephone(),
            "telephoneOrange": g.telephone("Orange"), "email": g.email(), "district": g.district(),
            "adresse": g.adresse(), "montant": g.montant(), "montant2": g.montant(5000, 20000, 500),
            "date": g.date(), "date2": g.date(2020, 2026),
        }
        self.assertEqual(obtenu, A["methodes"])

    def test_anonymisation(self):
        for cas in A["anonymes"]:
            self.assertEqual(G.anonymiser_valeur(cas["valeur"], cas["type"], cas["secret"]),
                             cas["resultat"], cas)

    def test_csv(self):
        c = A["csv"]
        self.assertEqual(G.lire_csv(c["entree"]), c["lu"])
        self.assertEqual(G.anonymiser_csv(c["entree"], c["regles"], c["secret"]), c["sortie"])

    def test_colonnes_et_ariary(self):
        for colonne, typ in A["colonnes"]:
            self.assertEqual(G.deviner_type(colonne), typ, colonne)
        for texte, n, f in A["ariary"]:
            self.assertEqual(G.lire_ariary(texte), n, texte)
            self.assertEqual(G.formater_ariary(texte), f, texte)


if __name__ == "__main__":
    unittest.main()
