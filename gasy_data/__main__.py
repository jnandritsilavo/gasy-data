"""Commande : python -m gasy_data (ou gasy-data une fois installé)."""
import argparse
import json
import sys

from . import (TYPES, __version__, analyser_telephone, anonymiser_csv, deviner_type, districts,
               ecrire_csv, faux_personnes, lire_csv, regions)


def _graine(valeur):
    if valeur is None:
        return 2026
    return int(valeur) if valeur.isdigit() else valeur


def _ecrire(texte, sortie=None):
    if sortie:
        with open(sortie, "w", encoding="utf-8", newline="") as f:
            f.write(texte)
    else:
        sys.stdout.write(texte)


def main(argv=None):
    p = argparse.ArgumentParser(prog="gasy-data", description="Données malgaches pour développeurs.",
                                epilog="Types d'anonymisation : " + ", ".join(TYPES))
    p.add_argument("--version", action="version", version=__version__)
    s = p.add_subparsers(dest="commande")

    t = s.add_parser("tel", help="analyser des numéros (ou un par ligne sur l'entrée)")
    t.add_argument("numeros", nargs="*")
    t.add_argument("--json", action="store_true")

    r = s.add_parser("regions", help="lister les régions, ou les districts d'une région")
    r.add_argument("region", nargs="*")
    r.add_argument("--json", action="store_true")

    f = s.add_parser("faux", help="créer de fausses personnes")
    f.add_argument("-n", type=int, default=10)
    f.add_argument("--graine")
    f.add_argument("--format", choices=["csv", "json"], default="csv")
    f.add_argument("-o", "--sortie")

    a = s.add_parser("anonymiser", help="anonymiser un fichier CSV")
    a.add_argument("fichier")
    a.add_argument("--regles", help='ex. "Nom=nom,Téléphone=telephone"')
    a.add_argument("--cle")
    a.add_argument("-o", "--sortie")

    o = p.parse_args(argv)
    try:
        if o.commande == "tel":
            numeros = o.numeros or [l for l in sys.stdin.read().splitlines() if l.strip()]
            resultats = [analyser_telephone(n) for n in numeros]
            if o.json:
                _ecrire(json.dumps(resultats, ensure_ascii=False, indent=2) + "\n")
                return 0
            for x in resultats:
                if x["valide"]:
                    print("\t".join([x["saisie"], x["affichage"], x["international"], x["operateur"] or "fixe"]))
                else:
                    print(x["saisie"] + "\tinvalide : " + x["raison"])
            return 0 if all(x["valide"] for x in resultats) else 2
        if o.commande == "regions":
            if o.region:
                d = districts(" ".join(o.region))
                if o.json:
                    _ecrire(json.dumps(d, ensure_ascii=False, indent=2) + "\n")
                else:
                    for x in d:
                        print(x["nom"])
            else:
                lst = regions()
                if o.json:
                    _ecrire(json.dumps(lst, ensure_ascii=False, indent=2) + "\n")
                else:
                    for x in lst:
                        print(x["nom"] + "\t" + x["province"] + "\t" + str(len(x["districts"])) + " districts")
            return 0
        if o.commande == "faux":
            if o.n < 0:
                raise ValueError("-n doit être un nombre entier positif.")
            personnes = faux_personnes(o.n, _graine(o.graine))
            if o.format == "json":
                _ecrire(json.dumps(personnes, ensure_ascii=False, indent=2) + "\n", o.sortie)
            else:
                entetes = ["nom", "prenom", "sexe", "dateNaissance", "telephone", "email",
                           "adresse", "district", "region"]
                _ecrire(ecrire_csv(entetes, [[x[e] for e in entetes] for x in personnes], ";"), o.sortie)
            return 0
        if o.commande == "anonymiser":
            if o.fichier == "-":
                texte = sys.stdin.read()
            else:
                with open(o.fichier, encoding="utf-8", newline="") as fic:
                    texte = fic.read()
            regles = {}
            if o.regles:
                for morceau in o.regles.split(","):
                    col, sep, typ = morceau.rpartition("=")
                    if not sep or not col.strip():
                        raise ValueError("Règle mal écrite : " + morceau + " (attendu Colonne=type)")
                    regles[col.strip()] = typ.strip()
            else:
                for col in lire_csv(texte)["entetes"]:
                    typ = deviner_type(col)
                    if typ != "garder":
                        regles[col] = typ
                sys.stderr.write("Règles devinées : " + (", ".join(c + "=" + t for c, t in regles.items())
                                                         or "aucune") + "\n")
            if o.cle is None:
                sys.stderr.write("Attention : sans --cle, n'importe qui peut refaire le même remplacement.\n")
            _ecrire(anonymiser_csv(texte, regles, "" if o.cle is None else o.cle), o.sortie)
            return 0
        p.print_help()
        return 1
    except (ValueError, OSError) as e:
        sys.stderr.write("Erreur : " + str(e) + "\n")
        return 1


if __name__ == "__main__":
    sys.exit(main())
