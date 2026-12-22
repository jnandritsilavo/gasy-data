"""Lecture et écriture CSV (séparateur ; , ou tabulation détecté), comme en JavaScript."""


def detecter_separateur(texte):
    premiere = texte.splitlines()[0] if texte else ""
    comptes = {";": 0, ",": 0, "\t": 0}
    guillemets = False
    for c in premiere:
        if c == '"':
            guillemets = not guillemets
        elif not guillemets and c in comptes:
            comptes[c] += 1
    if comptes[";"] >= comptes[","] and comptes[";"] >= comptes["\t"] and comptes[";"] > 0:
        return ";"
    if comptes["\t"] > comptes[","]:
        return "\t"
    return ","


def lire_csv(texte, separateur=None):
    """Renvoie {"separateur", "entetes", "lignes"}."""
    s = texte[1:] if texte.startswith("\ufeff") else texte
    sep = separateur or detecter_separateur(s)
    lignes, ligne, champ = [], [], ""
    i, guillemets = 0, False
    while i < len(s):
        c = s[i]
        if guillemets:
            if c == '"':
                if s[i + 1:i + 2] == '"':
                    champ += '"'
                    i += 2
                    continue
                guillemets = False
                i += 1
                continue
            champ += c
            i += 1
            continue
        if c == '"' and champ == "":
            guillemets = True
        elif c == sep:
            ligne.append(champ)
            champ = ""
        elif c in "\r\n":
            ligne.append(champ)
            champ = ""
            lignes.append(ligne)
            ligne = []
            if c == "\r" and s[i + 1:i + 2] == "\n":
                i += 1
        else:
            champ += c
        i += 1
    if champ != "" or ligne:
        ligne.append(champ)
        lignes.append(ligne)
    lignes = [l for l in lignes if not (len(l) == 1 and l[0] == "")]
    return {"separateur": sep, "entetes": lignes[0] if lignes else [], "lignes": lignes[1:]}


def ecrire_csv(entetes, lignes, separateur=";"):
    def champ(v):
        t = "" if v is None else str(v)
        if any(x in t for x in ('"', "\r", "\n")) or separateur in t:
            return '"' + t.replace('"', '""') + '"'
        return t

    return "".join(separateur.join(champ(v) for v in l) + "\r\n" for l in [entetes] + list(lignes))
