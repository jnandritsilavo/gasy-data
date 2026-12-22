import io
import os
import tempfile
import unittest
from contextlib import redirect_stdout, redirect_stderr

import gasy_data as G
from gasy_data.__main__ import main


class Telephone(unittest.TestCase):
    def test_formes(self):
        for saisie in ["034 12 345 67", "+261 34 12 345 67", "00261341234567", "341234567",
                       "+261 (0)34 12 345 67", "034.12.345.67"]:
            a = G.analyser_telephone(saisie)
            self.assertTrue(a["valide"], saisie)
            self.assertEqual(a["international"], "+261341234567")

    def test_operateurs(self):
        for p, op in {"032": "Orange", "037": "Orange", "033": "Airtel", "035": "Airtel",
                      "034": "Yas", "038": "Yas"}.items():
            self.assertEqual(G.operateur_de(p + "1234567"), op)
        self.assertEqual(G.prefixes("Telma"), ["034", "038"])
        self.assertFalse(G.est_telephone_valide("020 22 123 45", mobile_seulement=True))
        with self.assertRaises(G.GasyDataError):
            G.formater_telephone("123")


class Geo(unittest.TestCase):
    def test_compte(self):
        self.assertEqual(len(G.regions()), 24)
        self.assertEqual(len(G.districts()), 114)
        self.assertEqual(G.trouver_region("amoroni mania")["nom"], "Amoron'i Mania")
        self.assertEqual(G.trouver_district("ambato-boeny")["region"], "Boeny")
        with self.assertRaises(G.GasyDataError):
            G.districts("Paris")


class Faux(unittest.TestCase):
    def test_coherence(self):
        for p in G.faux_personnes(200, "cohérence"):
            self.assertTrue(G.est_telephone_valide(p["telephone"], mobile_seulement=True))
            self.assertEqual(G.trouver_district(p["district"])["region"], p["region"])
            self.assertIn(p["prenom"], G.DONNEES["prenoms"][p["sexe"]])

    def test_anonymisation_stable(self):
        a = G.anonymiser_valeur("034 11 222 33", "telephone", "k")
        self.assertEqual(a, G.anonymiser_valeur("+261341122233", "telephone", "k"))
        self.assertTrue(a.startswith("034 "))
        self.assertEqual(G.anonymiser_valeur("101 211 123 456", "masquer"), "1** *** *** ***")


class Commande(unittest.TestCase):
    def lancer(self, *args):
        sortie, erreurs = io.StringIO(), io.StringIO()
        with redirect_stdout(sortie), redirect_stderr(erreurs):
            code = main(list(args))
        return code, sortie.getvalue(), erreurs.getvalue()

    def test_tel_et_faux(self):
        code, sortie, _ = self.lancer("tel", "0341234567")
        self.assertEqual(code, 0)
        self.assertIn("Yas", sortie)
        self.assertEqual(self.lancer("tel", "036")[0], 2)
        code, sortie, _ = self.lancer("faux", "-n", "3", "--graine", "42")
        self.assertEqual(len(sortie.strip().splitlines()), 4)

    def test_anonymiser(self):
        with tempfile.TemporaryDirectory() as d:
            entree = os.path.join(d, "clients.csv")
            with open(entree, "w", encoding="utf-8") as f:
                f.write("Nom;Téléphone;Ville\nRAKOTO;034 11 222 33;Antsirabe\n")
            code, sortie, erreurs = self.lancer("anonymiser", entree, "--cle", "k")
            self.assertEqual(code, 0)
            self.assertIn("Règles devinées : Nom=nom, Téléphone=telephone", erreurs)
            self.assertNotIn("RAKOTO", sortie)
            self.assertIn("Antsirabe", sortie)


if __name__ == "__main__":
    unittest.main()
