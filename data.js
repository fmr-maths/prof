/*
  ============================================================
  DATA.JS — le seul fichier à modifier pour ajouter un chapitre
  ============================================================

  Pour AJOUTER UN CHAPITRE :
  1. Dépose tes fichiers directement dans le dossier du niveau concerné :
     pdfs/6e/  ou  pdfs/5e/  ou  pdfs/4e/
     (plus de sous-dossier par numéro de chapitre)
  2. Copie-colle un bloc { ... } ci-dessous (dans le bon niveau)
     et modifie titre + noms de fichiers.
  3. N'oublie pas la virgule à la fin de chaque bloc sauf le dernier.

  Pour un lien externe (Genially, site d'exercices...) au lieu d'un PDF,
  mets directement l'URL complète (https://...) à la place du nom de fichier.

  Si une ressource n'existe pas encore pour un chapitre, laisse "" (vide) :
  le bouton correspondant sera automatiquement grisé sur le site.
*/

// Mot de passe unique demandé à l'ouverture du site (à changer librement).
// ATTENTION : visible dans le code source, ce n'est qu'un filtre simple,
// pas une vraie protection.
const SITE_PASSWORD = "maths2026";

const SITE_DATA = {
  "6e": [
    {
      titre: "Chapitre 1 — Nombres entiers 1",
      lecon: "pdfs/6e/6e_01_Lecon.pdf",
      corrections: "pdfs/6e/6e_01_corr.pdf"
    },
    {
      titre: "Chapitre 2 — Distance 1",
      lecon: "pdfs/6e/6e_02_Lecon.pdf",
      corrections: "pdfs/6e/6e_02_corr.pdf"
    },
    {
      titre: "Chapitre 3 — Nombres entiers 2",
      lecon: "pdfs/6e/6e_03_Lecon.pdf",
      corrections: "pdfs/6e/6e_03_corr.pdf"
    },
    {
      titre: "Chapitre 4 — Fractions 1",
      lecon: "pdfs/6e/6e_04_lecon.pdf",
      corrections: "pdfs/6e/6e_04_corr.pdf"
    },
    {
      titre: "Chapitre 5 — Distance 2",
      lecon: "pdfs/6e/6e_05_Lecon.pdf",
      corrections: "pdfs/6e/6e_05_corr.pdf"
    },
    {
      titre: "Chapitre 6 — Fractions 2",
      lecon: "pdfs/6e/6e_06_Lecon.pdf",
      corrections: "pdfs/6e/6e_06_corr.pdf"
    },
    {
      titre: "Chapitre 7 — Angles 1",
      lecon: "pdfs/6e/6e_07_Lecon.pdf",
      corrections: "pdfs/6e/6e_07_corr.pdf"
    },
    {
      titre: "Chapitre 8 — Nombres décimaux 1",
      lecon: "pdfs/6e/6e_08_Lecon.pdf",
      corrections: "pdfs/6e/6e_08_corr.pdf"
    },
    {
      titre: "Chapitre 9 — Angles 2",
      lecon: "pdfs/6e/6e_09_Lecon.pdf",
      corrections: "pdfs/6e/6e_09_corr.pdf"
    },
    {
      titre: "Chapitre 10 — Nombres décimaux 2",
      lecon: "pdfs/6e/6e_10_lecon.pdf",
      corrections: "pdfs/6e/6e_10_corr.pdf"
    },
    {
      titre: "Chapitre 11 — Triangles 1",
      lecon: "pdfs/6e/6e_11_lecon.pdf",
      corrections: "pdfs/6e/6e_11_corr.pdf"
    },
    {
      titre: "Chapitre 12 — Nombres décimaux 3",
      lecon: "pdfs/6e/6e_12_lecon.pdf",
      corrections: "pdfs/6e/6e_12_corr.pdf"
    },
    {
      titre: "Chapitre 13 — Triangles 2",
      lecon: "pdfs/6e/6e_13_lecon.pdf",
      corrections: "pdfs/6e/6e_13_corr.pdf"
    },
    {
      titre: "Chapitre 14 — Nombres décimaux 4",
      lecon: "pdfs/6e/6e_14_lecon.pdf",
      corrections: "pdfs/6e/6e_14_corr.pdf"
    },
    {
      titre: "Chapitre 15 — Aires et Périmètres 1",
      lecon: "pdfs/6e/6e_15_lecon.pdf",
      corrections: "pdfs/6e/6e_15_corr.pdf"
    },
    {
      titre: "Chapitre 16 — Fractions 3",
      lecon: "pdfs/6e/6e_16_lecon.pdf",
      corrections: "pdfs/6e/6e_16_corr.pdf"
    },
    {
      titre: "Chapitre 17 — Proportionnalité 1",
      lecon: "pdfs/6e/6e_17_lecon.pdf",
      corrections: "pdfs/6e/6e_17_corr.pdf"
    },
    {
      titre: "Chapitre 18 — Symétrie axiale 1",
      lecon: "pdfs/6e/6e_18_lecon.pdf",
      corrections: "pdfs/6e/6e_18_corr.pdf"
    },
    {
      titre: "Chapitre 19 — Fractions 4",
      lecon: "pdfs/6e/6e_19_lecon.pdf",
      corrections: "pdfs/6e/6e_19_corr.pdf"
    },
    {
      titre: "Chapitre 20 — Aires et Périmètres 2",
      lecon: "pdfs/6e/6e_20_lecon.pdf",
      corrections: "pdfs/6e/6e_20_corr.pdf"
    },
    {
      titre: "Chapitre 21 — Symétrie axiale 2",
      lecon: "pdfs/6e/6e_21_lecon.pdf",
      corrections: "pdfs/6e/6e_21_corr.pdf"
    },
    {
      titre: "Chapitre 22 — Proportionnalité 2",
      lecon: "pdfs/6e/6e_22_lecon.pdf",
      corrections: "pdfs/6e/6e_22_corr.pdf"
    },
    {
      titre: "Chapitre 23 — Solides et Volumes",
      lecon: "pdfs/6e/6e_23_lecon.pdf",
      corrections: "pdfs/6e/6e_23_corr.pdf"
    }
  ],
  "5e": [
    {
      titre: "Chapitre 1 — Expression Numérique 1",
      lecon: "pdfs/5e/5e_01_Lecon.pdf",
      corrections: "pdfs/5e/5e_01_corr.pdf"
    },
    {
      titre: "Chapitre 2 — Triangles",
      lecon: "pdfs/5e/5e_02_Lecon.pdf",
      corrections: "pdfs/5e/5e_02_corr.pdf"
    },
    {
      titre: "Chapitre 3 — Quotient et Fraction 1",
      lecon: "pdfs/5e/5e_03_Lecon.pdf",
      corrections: "pdfs/5e/5e_03_corr.pdf"
    },
    {
      titre: "Chapitre 4 — Symétrie centrale",
      lecon: "pdfs/5e/5e_04_Lecon.pdf",
      corrections: "pdfs/5e/5e_04_corr.pdf"
    },
    {
      titre: "Chapitre 5 — Expression Numérique 2",
      lecon: "pdfs/5e/5e_05_lecon.pdf",
      corrections: "pdfs/5e/5e_05_corr.pdf"
    },
    {
      titre: "Chapitre 6 — Angles et droites 1",
      lecon: "pdfs/5e/5e_06_lecon.pdf",
      corrections: "pdfs/5e/5e_06_corr.pdf",
      jeu: "pdfs/5e/5e_06_jeu.html"
    },
    {
      titre: "Chapitre 7 — Nombres relatifs 1",
      lecon: "pdfs/5e/5e_07_lecon.pdf",
      corrections: "pdfs/5e/5e_07_corr.pdf"
    },
    {
      titre: "Chapitre 8 — Triangles et cercles 1",
      lecon: "pdfs/5e/5e_08_lecon.pdf",
      corrections: "pdfs/5e/5e_08_corr.pdf"
    },
    {
      titre: "Chapitre 9 — Division",
      lecon: "pdfs/5e/5e_09_Lecon.pdf",
      corrections: "pdfs/5e/5e_09_corr.pdf"
    },
    {
      titre: "Chapitre 10 — Angles et droites 2",
      lecon: "pdfs/5e/5e_10_Lecon.pdf",
      corrections: "pdfs/5e/5e_10_corr.pdf"
    },
    {
      titre: "Chapitre 11 — Quotient et Fraction 2",
      lecon: "pdfs/5e/5e_11_Lecon.pdf",
      corrections: "pdfs/5e/5e_11_corr.pdf"
    },
    {
      titre: "Chapitre 12 — Proportionnalité 1",
      lecon: "pdfs/5e/5e_12_Lecon.pdf",
      corrections: "pdfs/5e/5e_12_corr.pdf"
    },
    {
      titre: "Chapitre 13 — Parallélogrammes 1",
      lecon: "pdfs/5e/5e_13_Lecon.pdf",
      corrections: "pdfs/5e/5e_13_corr.pdf"
    },
    {
      titre: "Chapitre 14 — Nombres relatifs 2",
      lecon: "pdfs/5e/5e_14_Lecon.pdf",
      corrections: "pdfs/5e/5e_14_corr.pdf"
    },
    {
      titre: "Chapitre 15 — Triangles et cercles 2",
      lecon: "pdfs/5e/5e_15_Lecon.pdf",
      corrections: "pdfs/5e/5e_15_corr.pdf"
    },
    {
      titre: "Chapitre 16 — Calcul littéral 1",
      lecon: "pdfs/5e/5e_16_Lecon.pdf",
      corrections: "pdfs/5e/5e_16_corr.pdf"
    },
    {
      titre: "Chapitre 17 — Statistiques 1",
      lecon: "pdfs/5e/5e_17_Lecon.pdf",
      corrections: "pdfs/5e/5e_17_corr.pdf"
    },
    {
      titre: "Chapitre 18 — Parallélogrammes 2",
      lecon: "pdfs/5e/5e_18_Lecon.pdf",
      corrections: "pdfs/5e/5e_18_corr.pdf"
    },
    {
      titre: "Chapitre 19 — Proportionnalité 2",
      lecon: "pdfs/5e/5e_19_Lecon.pdf",
      corrections: "pdfs/5e/5e_19_corr.pdf"
    },
    {
      titre: "Chapitre 20 — Calcul littéral 2",
      lecon: "pdfs/5e/5e_20_Lecon.pdf",
      corrections: "pdfs/5e/5e_20_corr.pdf"
    },
    {
      titre: "Chapitre 21 — Statistiques 2",
      lecon: "pdfs/5e/5e_21_Lecon.pdf",
      corrections: "pdfs/5e/5e_21_corr.pdf"
    },
    {
      titre: "Chapitre 22 — Probabilité",
      lecon: "pdfs/5e/5e_22_Lecon.pdf",
      corrections: "pdfs/5e/5e_22_corr.pdf"
    }
  ],
  "4e": [
    {
      titre: "Chapitre 1 — Nombres relatifs 1",
      lecon: "pdfs/4e/4e_01_Lecon.pdf",
      corrections: "pdfs/4e/4e_01_corr.pdf"
    },
    {
      titre: "Chapitre 2 — Statistiques 1",
      lecon: "pdfs/4e/4e_02_Lecon.pdf",
      corrections: "pdfs/4e/4e_02_corr.pdf"
    },
    {
      titre: "Chapitre 3 — Nombres relatifs 2",
      lecon: "pdfs/4e/4e_03_lecon.pdf",
      corrections: "pdfs/4e/4e_03_corr.pdf"
    },
    {
      titre: "Chapitre 4 — Pavé droit",
      lecon: "pdfs/4e/4e_04_lecon.pdf",
      corrections: "pdfs/4e/4e_04_corr.pdf"
    },
    {
      titre: "Chapitre 5 — Calcul littéral 1",
      lecon: "pdfs/4e/4e_05_Lecon.pdf",
      corrections: "pdfs/4e/4e_05_corr.pdf"
    },
      {
      titre: "Chapitre 6 — Racine carrée",
      lecon: "pdfs/4e/4e_06_lecon.pdf",
      corrections: "pdfs/4e/4e_06_corr.pdf"
    },
    {
      titre: "Chapitre 7 — Statistiques 2",
      lecon: "pdfs/4e/4e_07_lecon.pdf",
      corrections: "pdfs/4e/4e_07_corr.pdf",
      jeu: "pdfs/4e/4e_07_jeu.html"
    },
    {
      titre: "Chapitre 8 — Théorème de Pythagore 1",
      lecon: "pdfs/4e/4e_08_lecon.pdf",
      corrections: "pdfs/4e/4e_08_corr.pdf"
    },
    {
      titre: "Chapitre 9 — Calcul avec les fractions 1",
      lecon: "pdfs/4e/4e_09_lecon.pdf",
      corrections: "pdfs/4e/4e_09_corr.pdf"
    },
    {
      titre: "Chapitre 10 — Géométrie dans l'Espace 1",
      lecon: "pdfs/4e/4e_10_Lecon.pdf",
      corrections: "pdfs/4e/4e_10_corr.pdf"
    },
    {
      titre: "Chapitre 11 — Calcul avec les fractions 2",
      lecon: "pdfs/4e/4e_11_Lecon.pdf",
      corrections: "pdfs/4e/4e_11_corr.pdf"
    },
    {
      titre: "Chapitre 12 — Proportionnalité 1",
      lecon: "pdfs/4e/4e_12_Lecon.pdf",
      corrections: "pdfs/4e/4e_12_corr.pdf"
    },
    {
      titre: "Chapitre 13 — Théorème de Pythagore 2",
      lecon: "pdfs/4e/4e_13_Lecon.pdf",
      corrections: "pdfs/4e/4e_13_corr.pdf"
    },
    {
      titre: "Chapitre 14 — Proportionnalité 2",
      lecon: "pdfs/4e/4e_14_Lecon.pdf",
      corrections: "pdfs/4e/4e_14_corr.pdf"
    },
    {
      titre: "Chapitre 15 — Thalès",
      lecon: "pdfs/4e/4e_15_Lecon.pdf",
      corrections: "pdfs/4e/4e_15_corr.pdf"
    },
    {
      titre: "Chapitre 16 — Calcul littéral 3",
      lecon: "pdfs/4e/4e_16_Lecon.pdf",
      corrections: "pdfs/4e/4e_16_corr.pdf"
    },
    {
      titre: "Chapitre 17 — Géométrie dans l'Espace 2",
      lecon: "pdfs/4e/4e_17_Lecon.pdf",
      corrections: "pdfs/4e/4e_17_corr.pdf"
    },
    {
      titre: "Chapitre 18 — Proportionnalité 3",
      lecon: "pdfs/4e/4e_18_Lecon.pdf",
      corrections: "pdfs/4e/4e_18_corr.pdf"
    },
    {
      titre: "Chapitre 19 — Proportionnalité 4",
      lecon: "pdfs/4e/4e_19_Lecon.pdf",
      corrections: "pdfs/4e/4e_19_corr.pdf"
    },
    {
      titre: "Chapitre 20 — Puissances",
      lecon: "pdfs/4e/4e_20_Lecon.pdf",
      corrections: "pdfs/4e/4e_20_corr.pdf"
    }
  ]
};

/*
  AUTOMATISMES_DATA — notions d'automatismes par niveau.
  Uniquement pour 6e et 5e (le 4e n'a pas cette rubrique : sa page niveau
  affiche directement les chapitres, comme avant).

  Pour AJOUTER UNE NOTION :
  1. Dépose tes fichiers dans pdfs/[niveau]/automatismes/ (ou où tu veux)
  2. Copie-colle un bloc { ... } ci-dessous et modifie titre + fichiers.
  3. "image", "video", "entrainement" peuvent être un PDF, une image,
     ou un lien complet (https://...). Laisse "" si la ressource n'existe
     pas encore : le bouton sera grisé automatiquement.
*/
const AUTOMATISMES_DATA = {
  "6e": [
    {
      titre: "N1",
      image: "pdfs/6e/automatismes/6e_N1_image.pdf",
      video: "https://youtu.be/2oBVEt83iEo",
      entrainement: "https://mathalea.fr/?uuid=ccb32&id=CM1N3B&uuid=e47ca&id=6AutoN1-2&v=eleve&es=211100000"
    },
    {
      titre: "N2",
      image: "pdfs/6e/automatismes/6e_N2_image.pdf",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=bcef9&id=6N2autoB-5&n=6&d=10&s=4&s2=3&s3=3&s4=1&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N3",
      image: "pdfs/6e/automatismes/6e_N3_image.pdf",
      video: "https://youtube.com/shorts/Y6r6WkUO_SY?si=rlFdd8QK-QQLxZ-5",
      entrainement: "https://coopmaths.fr/alea/?uuid=3a8f8&id=can6N22-03&n=3&d=10&i=1&cd=1&tip=0&uuid=93bb5&id=can6N21-01&n=3&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N4",
      image: "pdfs/6e/automatismes/6e_N4_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "N5",
      image: "pdfs/6e/automatismes/6e_N5_image.pdf",
      video: "https://www.youtube.com/shorts/j6YB4G9PXME",
      entrainement: "https://coopmaths.fr/alea/?uuid=5ec3c&id=auto5N1E-1&n=8&d=10&s=4&s2=3&s3=3&s4=true&cd=0&tip=0&uuid=7fa0e&id=auto5N1E-2&n=4&d=10&s=1-2&s2=false&s3=true&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "N6",
      image: "pdfs/6e/automatismes/6e_N6_image.pdf",
      video: "https://www.youtube.com/watch?v=bVTmCUF09sk",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=8NB5~q=1.-2.-3.~t=8~n=3&p=1~t=Diapo%202~c=2~o=true~d=normal~at=10~sl=0_i=8NB2~q=0.-1.-4.~t=8~n=3"
    },
    {
      titre: "N7",
      image: "pdfs/6e/automatismes/6e_N7_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "N8",
      image: "pdfs/6e/automatismes/6e_N8_image.pdf",
      video: "https://youtube.com/shorts/f5wbph4Jeqk?si=OMS6NYXWD_M-wUJv",
      entrainement: "https://coopmaths.fr/alea/?uuid=e1b05&id=2N20-flash2&n=4&d=10&s=3&s2=4&cd=1&tip=0&uuid=af4b1&id=6N3autoD&uuid=918c2&id=5N1I-1&v=eleve&es=211100000"
    },
    {
      titre: "N9",
      image: "pdfs/6e/automatismes/6e_N9_image.pdf",
      video: "https://youtu.be/1YWM6nwVZuY",
      entrainement: "https://coopmaths.fr/alea/?uuid=daaa3&id=can6C53-01&n=5&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "M1",
      image: "pdfs/6e/automatismes/6e_M1_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=5d1e2&id=6AutoL1&n=6&d=10&s=3&s2=1&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "M2",
      image: "pdfs/6e/automatismes/6e_M2_image.pdf",
      video: "https://youtube.com/shorts/RKwkakI_yp8?si=ToLmXdjwbSNA_AOo",
      entrainement: "https://coopmaths.fr/alea/?uuid=816f5&id=1A-C07-7&n=6&d=10&qcm=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "M3",
      image: "pdfs/6e/automatismes/6e_M3_image.pdf",
      video: "https://youtube.com/shorts/kRSQleN416w?si=0G4e93aZbmkCYb4j",
      entrainement: "https://mathalea.fr/?uuid=b92fc&id=3AutoM02&n=9&d=10&s=mult*0_0.1-1.1-2.1-3.0-4.0-5.0*1*div&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "M4",
      image: "pdfs/6e/automatismes/6e_M4_image.pdf",
      video: "https://youtu.be/WFgTTzpncoQ?is=U3qTSql4hZzeuR_u",
      entrainement: "https://coopmaths.fr/alea/?uuid=ec9ef&id=6AutoG2-3&n=1&d=10&s=4&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "M5",
      image: "pdfs/6e/automatismes/6e_M5_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=cb91f&id=canc3M02&n=3&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "M6",
      image: "pdfs/6e/automatismes/6e_M6_image.pdf",
      video: "https://www.youtube.com/watch?v=xM04nceMe5A",
      entrainement: "https://coopmaths.fr/alea/?uuid=e52ba&id=can6M06&n=1&d=10&qcm=0&cd=1&tip=0&uuid=ab280&id=6M1autoE-1&n=1&d=10&s=1-2&s2=1&s3=true&cd=1&tip=0&uuid=79035&id=can6M01&v=eleve&es=211100000"
    },
    {
      titre: "M7",
      image: "pdfs/6e/automatismes/6e_M7_image.pdf",
      video: "https://youtu.be/179kE7MYmD4",
      entrainement: "https://coopmaths.fr/alea/?uuid=95313&id=6M2autoA&n=3&d=10&s=3-4-9-10&s2=2&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "M8",
      image: "pdfs/6e/automatismes/6e_M8_image.pdf",
      video: "https://youtu.be/6SQLVcLPwNs",
      entrainement: "https://coopmaths.fr/alea/?uuid=a17c6&id=can6M2-02&n=2&d=10&s=1&s2=true&s3=2&qcm=0&i=1&cd=1&tip=0&uuid=83be3&id=6M2autoC&n=2&d=10&s=4&s2=1&s3=2&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "M9 et M10",
      image: "pdfs/6e/automatismes/6e_M9_image.pdf",
      video: "https://youtu.be/yl-0fDDVs-4",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6MC2~o=0~q=0.~t=8~n=4"
    },
    {
      titre: "M11",
      image: "pdfs/6e/automatismes/6e_M11_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "M12 et M13 ",
      image: "pdfs/6e/automatismes/6e_M12_image.pdf",
      video: "https://youtu.be/s2xX5cn9UPs?is=NDJ-459X8W9d6PSm",
      entrainement: "https://coopmaths.fr/alea/?uuid=2ce11&id=canc3D01&n=3&d=10&s=true&qcm=0&cd=1&tip=0&uuid=51242&id=canc3D04&n=2&d=10&s=true&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "M14 et M15",
      image: "pdfs/6e/automatismes/6e_M14_image.pdf",
      video: "https://youtube.com/shorts/TZbEahLknpw?is=meSVuqsj328dXSj8",
      entrainement: "https://coopmaths.fr/alea/?uuid=1630a&id=can6D06&n=4&d=10&qcm=0&cd=1&tip=0&uuid=62450&id=can6D05&n=4&d=10&qcm=0&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "M16",
      image: "pdfs/6e/automatismes/6e_M16_image.pdf",
      video: "https://youtube.com/shorts/bm_oberrwes?is=Rl6MsJZx4be4KK2G",
      entrainement: "https://coopmaths.fr/alea/?uuid=ebb39&id=can6D07&n=3&d=10&qcm=0&cd=1&tip=0&uuid=de920&id=auto6M4E&n=3&d=10&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "G1",
      image: "pdfs/6e/automatismes/6e_G1_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=d81c6&id=6AutoG1&uuid=3dbda&id=6AutoG1-7&v=eleve&es=211100000"
    },
    {
      titre: "G2",
      image: "pdfs/6e/automatismes/6e_G2_image.pdf",
      video: "https://youtu.be/HkcLxx_E7XE",
      entrainement: ""
    },
    {
      titre: "G3",
      image: "pdfs/6e/automatismes/6e_G3_image.pdf",
      video: "https://youtu.be/13tKajQveS4",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=8GC5~t=8~n=4"
    },
    {
      titre: "G4",
      image: "pdfs/6e/automatismes/6e_G4_image.pdf",
      video: "https://youtu.be/zaxfvREzt2M",
      entrainement: "https://coopmaths.fr/alea/?uuid=90e1a&id=6G1autoD&n=4&d=10&s=3&s2=1-2-3-4-5-6&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "G5",
      image: "pdfs/6e/automatismes/6e_G5_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=051aa&id=3AutoG07&n=7&d=10&s=8&s2=false&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "D1",
      image: "pdfs/6e/automatismes/6e_D1_image.pdf",
      video: "https://youtu.be/F07kPOfyBpY",
      entrainement: "https://coopmaths.fr/alea/?uuid=adac4&id=6AutoS1-1&i=1&uuid=a3e96&id=6AutoS1-3&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "P1",
      image: "pdfs/6e/automatismes/6e_P1_image.pdf",
      video: "https://www.youtube.com/watch?v=flwL9uaEWNM",
      entrainement: "https://coopmaths.fr/alea/?uuid=26a94&id=6AutoP1-2&uuid=6796e&id=CM2N3A-14&v=eleve&es=211100000"
    },
    {
      titre: "P2",
      image: "pdfs/6e/automatismes/6e_P2_image.pdf",
      video: "https://youtu.be/EBhebO7ccHI",
      entrainement: "https://coopmaths.fr/alea/?uuid=c71fb&id=6AutoP2&i=1&uuid=a8e75&id=canc3C09&n=3&d=10&qcm=0&i=1&cd=0&tip=0&v=eleve&numerique=1&es=211100000"
    }
  ],
  "5e": [
    {
      titre: "N1",
      image: "pdfs/5e/automatismes/5e_N1_image.pdf",
      video: "https://youtube.com/shorts/STSpfU7Fjzw?is=ovorpP_a5Apfh32-",
      entrainement: "https://coopmaths.fr/alea/?uuid=d5a6d&id=2N20-2&alea=8GFD&v=eleve&es=211100000"
    },
    {
      titre: "N2",
      image: "pdfs/5e/automatismes/5e_N2_image.pdf",
      video: "https://youtube.com/shorts/61AI845jrVY?si=cJVm0ENFQigfymBA",
      entrainement: "https://coopmaths.fr/alea/?uuid=bbcac&id=6N2J-2&i=1&uuid=37268&id=6N2K-3&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N3",
      image: "pdfs/5e/automatismes/5e_N3_image.pdf",
      video: "https://www.youtube.com/watch?v=5cFeMPqRvIY",
      entrainement: "https://coopmaths.fr/alea/?uuid=ac64a&id=5N1autoC&i=1&alea=QABw&v=eleve&es=211100000"
    },
    {
      titre: "N4",
      image: "pdfs/5e/automatismes/5e_N4_image.pdf",
      video: "https://coopmaths.fr/alea/?uuid=aa22e&id=can6N17&n=4&d=10&qcm=0&cd=1&tip=0&uuid=82ed5&id=5N3autoD&v=eleve&es=211100000",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6NE5~o=4~q=4.0,1~t=8~n=4"
    },
    {
      titre: "N5",
      image: "pdfs/5e/automatismes/5e_N5_image.pdf",
      video: "https://www.youtube.com/shorts/j6YB4G9PXME",
      entrainement: "https://coopmaths.fr/alea/?uuid=c5e16&id=6AutoN4-5&uuid=4ce49&id=canc3C22&n=3&d=10&qcm=0&cd=1&tip=0&uuid=fc635&id=CM2N3H-2&n=6&d=10&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "N6",
      image: "pdfs/5e/automatismes/5e_N6_image.pdf",
      video: "https://youtube.com/shorts/CFtFN_IO8xU?si=PV34CwYE60zSIJaL",
      entrainement: "https://coopmaths.fr/alea/?uuid=c3e17&id=5N1autoF-2&n=2&d=10&qcm=0&i=1&cd=1&tip=0&uuid=1293c&id=5N1autoF-1&n=2&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "N7",
      image: "pdfs/5e/automatismes/5e_N7_image.pdf",
      video: "https://youtu.be/7nafaeXSc2A?is=JCWx9uX0RzN5UjI0",
      entrainement: "https://coopmaths.fr/alea/?uuid=1293c&id=auto5N1F-flash1&n=2&d=10&qcm=0&cd=1&tip=0&uuid=c3e17&id=auto5N1F-flash2&n=2&d=10&qcm=0&cd=1&tip=0&uuid=a5c5a&id=auto5N1D&n=2&d=10&s=2-3-4-5-6-7-8-9&cd=1&tip=0&uuid=f8095&id=can5C37&n=2&d=10&qcm=0&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "N8",
      image: "pdfs/5e/automatismes/5e_N8_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "N9",
      image: "pdfs/5e/automatismes/5e_N9_image.pdf",
      video: "https://youtu.be/5cFeMPqRvIY",
      entrainement: "https://coopmaths.fr/alea/?uuid=4e27f&id=CM2N3A-1&uuid=9db38&id=CM2N3A-10&v=eleve&es=211100000"
    },
    {
      titre: "N10",
      image: "pdfs/5e/automatismes/5e_N10_image.pdf",
      video: "https://youtube.com/shorts/Y6r6WkUO_SY?is=JOP8wdt37Mgebtcw",
      entrainement: "https://coopmaths.fr/alea/?uuid=91d72&id=auto5N3B&v=eleve&es=211100000"
    },
    {
      titre: "N11",
      image: "pdfs/5e/automatismes/5e_N11_image.pdf",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=6a15e&id=5N3autoC&n=8&d=10&s=3&s2=6&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "N12",
      image: "pdfs/5e/automatismes/5e_N12_image.pdf",
      video: "https://www.youtube.com/shorts/_Too2ZiRwh4",
      entrainement: "https://coopmaths.fr/alea/?uuid=82ed5&id=5N3autoD&n=3&d=10&s=13&s2=1-2-4-6&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N13",
      image: "pdfs/5e/automatismes/5e_N13_image.pdf",
      video: "https://www.youtube.com/watch?v=QMg0nEhHPbo",
      entrainement: "https://coopmaths.fr/alea/?uuid=4718e&id=5N3autoE&n=5&d=10&s=11&s2=2&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "N14",
      image: "pdfs/5e/automatismes/5e_N14_image.pdf",
      video: "https://youtube.com/shorts/d514xOd8ljw?si=S-GXMKDVTe0JGIzp",
      entrainement: "https://coopmaths.fr/alea/?uuid=87514&id=6N3I&uuid=f3b31&id=can6C43&n=4&d=10&s2=false&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "N15",
      image: "pdfs/5e/automatismes/5e_N15_image.pdf",
      video: "https://www.youtube.com/shorts/m4aDvXKiLB8",
      entrainement: "https://coopmaths.fr/alea/?uuid=67f4a&id=5N3autoK&uuid=82ed5&id=5N3autoD&v=eleve&es=211100000"
    },
    {
      titre: "N16",
      image: "pdfs/5e/automatismes/5e_N16_image.pdf",
      video: "https://youtube.com/shorts/-tn8jGQjoGg?si=L9XDDswUCWCBjbIL",
      entrainement: "https://coopmaths.fr/alea/?uuid=51ab4&id=5N3B&n=5&d=10&s=11*melange*0*0*0*1&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N17",
      image: "pdfs/5e/automatismes/5e_N17_image.pdf",
      video: "https://www.youtube.com/watch?v=flwL9uaEWNM",
      entrainement: "https://coopmaths.fr/alea/?uuid=26a94&id=6AutoP1-2&uuid=6796e&id=CM2N3A-14&v=eleve&es=211100000"
    },
    {
      titre: "N18",
      image: "pdfs/5e/automatismes/5e_N18_image.pdf",
      video: "https://youtube.com/shorts/NLCiO2x2Qa8?si=_7Ne6SFY3Ww7AsZk",
      entrainement: "https://coopmaths.fr/alea/?uuid=eb1e8&id=2I11-3&n=5&d=10&s=1&s2=1-6&i=1&cd=1&tip=0&alea=DMh6&numerique=1&v=eleve&es=211100000"
    },
    {
      titre: "N19",
      image: "pdfs/5e/automatismes/5e_N19_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=67f4a&id=5N3autoK&i=1&uuid=13f50&id=6N1E-1&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "N20",
      image: "pdfs/5e/automatismes/5e_N20_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "N21",
      image: "pdfs/5e/automatismes/5e_N21_image.pdf",
      video: "https://youtube.com/shorts/2U4PpmXSaF4?si=R6F-Gczvjetgq4b7",
      entrainement: ""
    },
    {
      titre: "N22, N23 et N24",
      image: "pdfs/5e/automatismes/5e_N22_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "N25",
      image: "pdfs/5e/automatismes/5e_N25_image.pdf",
      video: "https://youtube.com/shorts/D3ht313y3BE?si=Wzm6GIGlwQ2yd3pn",
      entrainement: "https://mathalea.fr/?uuid=84b48&id=5N5autoD-1&n=5&d=10&qcm=0&i=1&cd=1&tip=0&numerique=1&v=eleve&es=211100000"
    },
    {
      titre: "G1 et G2",
      image: "pdfs/5e/automatismes/5e_G1_image.pdf",
      video: "https://youtu.be/SUbrvtGKO0c",
      entrainement: "https://coopmaths.fr/alea/?uuid=50614&id=6N1G-1&i=1&uuid=46799&id=CM1N3J-flash1&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "G3 et G4",
      image: "pdfs/5e/automatismes/5e_G3_image.pdf",
      video: "https://youtu.be/LGmkuchMzrw",
      entrainement: "https://coopmaths.fr/alea/?uuid=5f117&id=6M3B&uuid=136dd&id=6G8A&v=eleve&es=211100000"
    },
    {
      titre: "G5",
      image: "pdfs/6e/automatismes/6e_G5_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=051aa&id=3AutoG07&n=7&d=10&s=8&s2=false&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "G6",
      image: "pdfs/5e/automatismes/5e_G6_image.pdf",
      video: "https://youtube.com/shorts/Ecbvay2VNIA?si=RCeXmnZ1RFnQwEQs",
      entrainement: "https://coopmaths.fr/alea/?uuid=f57fe&id=CM2G5C-1&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "G7",
      image: "pdfs/5e/automatismes/5e_G7_image.pdf",
      video: "https://www.youtube.com/watch?v=bzzwmq5ZAwU",
      entrainement: "https://coopmaths.fr/alea/?uuid=da157&id=5G3autoA&n=1&d=10&s=1-2-3-4&i=1&cd=1&tip=0&alea=c2dN&v=eleve&es=211100000"
    },
    {
      titre: "G8",
      image: "pdfs/5e/automatismes/5e_G8_image.pdf",
      video: "https://www.youtube.com/shorts/7lLLl5cEg-k",
      entrainement: "https://coopmaths.fr/alea/?uuid=8ea24&id=5G3autoB-1&v=eleve&es=211100000"
    },
        {
      titre: "G9",
      image: "pdfs/5e/automatismes/5e_G9_image.pdf",
      video: "https://youtu.be/W4LJSSMcMcw?is=0BIeqBWQJmCtRndy",
      entrainement: "https://mathalea.fr/?uuid=1f334&id=5G4autoA&n=10&d=10&s=3-4-5-6-7-8&i=1&cd=1&tip=0&alea=5D9X&uuid=fe08e&id=6G4A-2&n=6&d=10&s=false&i=1&cd=1&tip=0&alea=VkHd&v=eleve&es=211100000"
    },
    {
      titre: "G10",
      image: "pdfs/5e/automatismes/5e_G9_image.pdf",
      video: "https://youtube.com/shorts/xYbqwdEYgV8?is=Htq_C58aRpSkuCYn",
      entrainement: "https://coopmaths.fr/alea/?uuid=cded3&id=6G4B-2&uuid=e8d33&id=6AutoG1-5&n=1&d=10&s=5&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "G11",
      image: "pdfs/5e/automatismes/5e_G11_image.pdf",
      video: "https://youtu.be/uxlzcKL0emg",
      entrainement: "https://coopmaths.fr/alea/?uuid=01875&id=6G5A&i=1&uuid=91875&id=6G5A-1&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "G12",
      image: "pdfs/5e/automatismes/5e_G12_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "G13",
      image: "pdfs/5e/automatismes/5e_G13_image.pdf",
      video: "https://www.youtube.com/shorts/b_GK_S4pdIU",
      entrainement: "https://coopmaths.fr/alea/?uuid=7353f&id=5G5autoA&v=eleve&es=211100000"
    },
    {
      titre: "G14",
      image: "pdfs/5e/automatismes/5e_G14_image.pdf",
      video: "https://www.youtube.com/shorts/oWKssO1IFxM",
      entrainement: "https://coopmaths.fr/alea/?uuid=7b386&id=5G5autoB-1&n=3&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "G15",
      image: "pdfs/5e/automatismes/5e_G15_image.pdf",
      video: "https://www.youtube.com/shorts/1v9sz3R572E",
      entrainement: "https://coopmaths.fr/alea/?uuid=29407&id=6G3B-2&uuid=3acc1&id=6G3C&uuid=d7052&id=6G3B-1&uuid=e0bca&id=6G6F&v=eleve&es=211100000"
    },
    {
      titre: "G16",
      image: "pdfs/4e/automatismes/4e_A13_image.jpg",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=b6c33&id=6AutoG2&n=3&d=10&s=false&s2=false&s4=false&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "G17",
      image: "pdfs/5e/automatismes/5e_G17_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "D1",
      image: "pdfs/5e/automatismes/5e_D1_image.pdf",
      video: "https://youtu.be/y2uadCcI1iI",
      entrainement: "https://coopmaths.fr/alea/?uuid=86db6&id=5D2autoA&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "D2",
      image: "pdfs/5e/automatismes/5e_D2_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "D3",
      image: "pdfs/5e/automatismes/5e_D3_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "P1",
      image: "pdfs/5e/automatismes/5e_P1_image.pdf",
      video: "https://www.youtube.com/watch?v=YQx6EFCRnqI",
      entrainement: "https://mathalea.fr/?uuid=a3fc1&id=5P1F-1&n=2&d=10&s=1-4-5-6&s2=false&s3=true&cd=1&tip=0&uuid=05763&id=CM1P3A&n=2&d=10&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "P2",
      image: "pdfs/5e/automatismes/5e_P2_image.pdf",
      video: "https://www.youtube.com/shorts/8xO9e6lcP7M",
      entrainement: "https://mathalea.fr/?uuid=e3597&id=5P1C-flash2&n=3&d=10&qcm=0&cd=1&tip=0&v=eleve&es=211100000"
    }
  ],
    "4e": [
    {
      titre: "A1 : arrondir un nombre",
      image: "pdfs/4e/automatismes/4e_A1_image.pdf",
      video: "https://www.youtube.com/shorts/TYWOREqsE4U",
      entrainement: "https://coopmaths.fr/alea/?uuid=de7d5&id=canc3N04&uuid=ad44e&id=can6N06&n=3&d=10&qcm=0&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A2 : appartenance à une droite",
      image: "pdfs/4e/automatismes/4e_A2_image.pdf",
      video: "https://www.youtube.com/watch?v=LL5qftVMWFo",
      entrainement: "https://coopmaths.fr/alea/?uuid=9af23&id=6AutoG1-2&n=1&d=10&s=1&s2=4&cd=1&tip=0&v=eleve&es=211100110"
    },
    {
      titre: "A3 : multiplier ou diviser par 10; 100; 1 000",
      image: "pdfs/4e/automatismes/4e_A3_image.pdf",
      video: "https://www.youtube.com/shorts/j6YB4G9PXME",
      entrainement: "https://coopmaths.fr/alea/?uuid=c5e16&id=6AutoN4-5&uuid=4ce49&id=canc3C22&n=3&d=10&qcm=0&cd=1&tip=0&uuid=fc635&id=CM2N3H-2&n=6&d=10&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "A4 : tracer le schéma d'un triangle à main levée",
      image: "pdfs/4e/automatismes/4e_A4_image.png",
      video: "",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6GC7~t=8~n=4"
    },
    {
      titre: "A5 : calculer le 3e angle d’un triangle ",
      image: "pdfs/4e/automatismes/4e_A5_image.pdf",
      video: "https://www.youtube.com/shorts/oWKssO1IFxM",
      entrainement: "https://coopmaths.fr/alea/?uuid=7b386&id=5G5autoB-1&n=3&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A6 : coordonnées dans le plan",
      image: "pdfs/4e/automatismes/4e_A6_image.pdf",
      video: "https://www.youtube.com/shorts/7MCWfxI1s0s",
      entrainement: "https://coopmaths.fr/alea/?uuid=ab969&id=5G1B-2&v=eleve&es=211100000"
    },
    {
      titre: "A7 : calculer en respectant les priorités opératoires",
      image: "pdfs/4e/automatismes/4e_A7_image.pdf",
      video: "https://youtube.com/shorts/Er33dUzEwws?si=ek63BZD2nKGQI-bA",
      entrainement: "https://coopmaths.fr/alea/?uuid=4c10a&id=5N1G-1&v=eleve&es=211100000"
    },
    {
      titre: "A8 : nommer un angle",
      image: "pdfs/4e/automatismes/4e_A8_image.pdf",
      video: "https://www.youtube.com/shorts/Mlwr-4cCDnk",
      entrainement: "https://coopmaths.fr/alea/?uuid=e10d1&id=6G4A&v=eleve&es=211100000"
    },
    {
      titre: "A9 : trouver des fractions égales",
      image: "pdfs/4e/automatismes/4e_A9_image.pdf",
      video: "https://www.youtube.com/watch?v=QMg0nEhHPbo",
      entrainement: "https://coopmaths.fr/alea/?uuid=4718e&id=5N3autoE&n=5&d=10&s=11&s2=2&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A10 : lire l'abscisse d'un point sur une droite graduée",
      image: "pdfs/4e/automatismes/4e_A10_image.pdf",
      video: "https://www.youtube.com/shorts/_Too2ZiRwh4",
      entrainement: "https://coopmaths.fr/alea/?uuid=aa22e&id=can6N17&n=4&d=10&qcm=0&cd=1&tip=0&uuid=82ed5&id=5N3autoD&v=eleve&es=211100000"
    },
    {
      titre: "A11 : multiplier en ligne",
      image: "pdfs/4e/automatismes/4e_A11_image.pdf",
      video: "https://coopmaths.fr/alea/?uuid=aa22e&id=can6N17&n=4&d=10&qcm=0&cd=1&tip=0&uuid=82ed5&id=5N3autoD&v=eleve&es=211100000",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6NE5~o=4~q=4.0,1~t=8~n=4"
    },
    {
      titre: "A12 : appliquer un programme de calcul",
      image: "pdfs/4e/automatismes/4e_A12_image.pdf",
      video: "https://www.youtube.com/shorts/Ru4gXTqvO9g",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=5NE9~o=3~q=3.-4.~t=8~n=4"
    },
    {
      titre: "A13 : identifier les quadrilatères",
      image: "pdfs/4e/automatismes/4e_A13_image.jpg",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=b6c33&id=6AutoG2&n=3&d=10&s=false&s2=false&s4=false&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A14 : connaître la symétrie centrale",
      image: "pdfs/4e/automatismes/4e_A14_image.pdf",
      video: "https://www.youtube.com/shorts/b4zWYVfBRdo",
      entrainement: "https://coopmaths.fr/alea/?uuid=9f711&id=5G3A&uuid=428b2&id=5G3A-13&v=eleve&es=211100000"
    },
    {
      titre: "A15 : connaitre l'ecriture décimale et la fraction décimale d'un même nombre",
      image: "pdfs/4e/automatismes/4e_A15_image.pdf",
      video: "https://www.youtube.com/shorts/Y6r6WkUO_SY",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6NB1~o=1,2~q=1.-2.~t=8~n=6"
    },
    {
      titre: "A16 : calculer des périmètres",
      image: "pdfs/4e/automatismes/4e_A16_image.jpg",
      video: "https://youtu.be/KIg0armGkwE",
      entrainement: "https://coopmaths.fr/alea/?uuid=08764&id=can6M12&n=3&d=10&qcm=0&cd=1&tip=0&uuid=f2a18&id=6M1C&n=2&d=10&s=1&s2=true&s3=4&s4=3&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A17 : calcul des aires",
      image: "pdfs/4e/automatismes/4e_A17_image.jpg",
      video: "https://youtube.com/shorts/tpVTWjEnNYw?si=wdD6OqO52t5B1Ps4",
      entrainement: "https://coopmaths.fr/alea/?uuid=9e8f9&id=3AutoM06-1&i=1&uuid=8b391&id=1A-C07-5&n=2&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A18 : comparer des fractions",
      image: "pdfs/4e/automatismes/4e_A18_image.pdf",
      video: "https://youtube.com/shorts/d514xOd8ljw?is=GilsNSofzWf4QxXJ",
      entrainement: "https://coopmaths.fr/alea/?uuid=d7e11&id=4C20&n=5&d=10&s=11&s2=false&i=1&cd=1&tip=0&uuid=d7e12&id=4C20-4&i=1&uuid=80ed9&id=4C20-2&i=1&v=eleve&es=211100000"
    },
    {
      titre: "A19 : identifier les multiples et diviseurs d'un nombre",
      image: "pdfs/4e/automatismes/4e_A19_image.pdf",
      video: "https://youtube.com/shorts/f5wbph4Jeqk?is=qFNwHWyxUXpTZ3yN",
      entrainement: "https://coopmaths.fr/alea/?uuid=af4b1&id=6N3autoD&n=5&d=10&s=7&cd=1&tip=0&uuid=918c2&id=5N1I-1&v=eleve&es=211100000"
    },
    {
      titre: "A20 : Faire le lien entre écriture décimale et pourcentage",
      image: "pdfs/4e/automatismes/4e_A20_image.pdf",
      video: "https://youtube.com/shorts/kL9zMHK9nsE?is=W_3zUajpGyQp_iqg",
      entrainement: "https://coopmaths.fr/alea/?uuid=8e718&id=1A-C04-6&n=2&d=10&qcm=0&i=1&cd=1&tip=0&uuid=dba07&id=2I10-flash1&n=2&d=10&qcm=0&i=1&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A21 : Mobiliser les critères de divisibilité",
      image: "pdfs/4e/automatismes/4e_A21_image.pdf",
      video: "https://youtube.com/shorts/STSpfU7Fjzw?is=ovorpP_a5Apfh32-",
      entrainement: "https://coopmaths.fr/alea/?uuid=d5a6d&id=2N20-2&alea=8GFD&v=eleve&es=211100000"
    },
    {
      titre: "A22 : Reconnaitre le prisme droit",
      image: "pdfs/4e/automatismes/4e_A22_image.pdf",
      video: "https://youtube.com/shorts/3P9L2ry64FI?si=HSEA6-7kgiTmLdOG",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=6GB1~q=0.-1.-2.-3.~t=8~n=6"
    },
    {
      titre: "A23 : calculer une proportion",
      image: "pdfs/4e/automatismes/4e_A23_image.pdf",
      video: "https://www.youtube.com/shorts/Ekfb0aMOqJs",
      entrainement: "https://coopmaths.fr/alea/?uuid=01d6c&id=5P1B-1&n=4&d=10&s=2&s2=false&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A24 : calculer double/ moitié, triple, quart, etc.",
      image: "pdfs/4e/automatismes/4e_A24_image.jpg",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=26a94&id=6AutoP1-2&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A25 : additionner et soustraire des fractions",
      image: "pdfs/4e/automatismes/4e_A25_image.pdf",
      video: "https://youtube.com/shorts/-tn8jGQjoGg?si=L9XDDswUCWCBjbIL",
      entrainement: "https://coopmaths.fr/alea/?uuid=51ab4&id=5N3B&n=5&d=10&s=11*melange*0*0*0*1&i=1&cd=1&tip=0&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A26 : reconnaître médiatrice et hauteur dans un triangle",
      image: "pdfs/4e/automatismes/4e_A26_image.pdf",
      video: "https://youtube.com/shorts/QUz2twimCk0?si=9ZYLDAiN9W4UQzpe",
      entrainement: "https://coopmaths.fr/alea/?uuid=c7c78&id=5G5E-2&i=1&uuid=1d202&id=5G5E-1&i=1&uuid=0dbe7&id=6G3B&i=1&uuid=29407&id=6G3B-2&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A27 : reconnaitre le centre de symétrie d'une figure",
      image: "pdfs/4e/automatismes/4e_A27_image.pdf",
      video: "https://youtube.com/shorts/S_b7oJaFI4Q?si=toAUGkJWn2LIOd7k",
      entrainement: "https://mathsmentales.net/wall.html?a=,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=5GT1~t=8~n=6"
    },
    {
      titre: "A28 : diviser par 10 ; 100 ; 1 000",
      image: "pdfs/4e/automatismes/4e_A28_image.pdf",
      video: "https://www.youtube.com/shorts/SRnLD1DoUl0",
      entrainement: "https://coopmaths.fr/alea/?uuid=df9d3&id=CM2N3B-4&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A29 : calculer volume d'un cube, d'un pavé droit et d'un prisme droit",
      image: "pdfs/4e/automatismes/4e_A29_image.pdf",
      video: "https://youtube.com/shorts/kY0UFTL8KWo?si=cFUSRubF1nlmGTQP",
      entrainement: "https://coopmaths.fr/alea/?uuid=f8019&id=can6M3-03&i=1&uuid=279da&id=5G2C-1&i=1&uuid=ac923&id=3AutoM07-2&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A30 : écritre un nombre sous différentes formes",
      image: "pdfs/5e/automatismes/5e_N19_image.png",
      video: "",
      entrainement: "https://coopmaths.fr/alea/?uuid=67f4a&id=5N3autoK&i=1&uuid=13f50&id=6N1E-1&i=1&v=eleve&numerique=1&es=211100000"
    },
    {
      titre: "A31 : convertir les longueurs, masses, capacité",
      image: "pdfs/4e/automatismes/4e_A31_image.pdf",
      video: "https://youtube.com/shorts/kRSQleN416w?si=0G4e93aZbmkCYb4j",
      entrainement: "https://mathalea.fr/?uuid=b92fc&id=3AutoM02&n=9&d=10&s=mult*0_0.1-1.1-2.1-3.0-4.0-5.0*1*div&cd=1&tip=0&v=eleve&es=211100000"
    },
    {
      titre: "A32 : identifier les angles alternes-internes et correspondants",
      image: "pdfs/4e/automatismes/4e_A32_image.pdf",
      video: "https://youtube.com/shorts/Jg2yYXjsZ98?si=1ItLtwOQY6f8Qonw",
      entrainement: "https://mathsmentales.net/wall.html?a=iATlCU,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=5GB5~o=3~q=3.~t=0~n=4"
    },
    {
      titre: "A33 : démontrer le parallélisme grâce aux angles",
      image: "pdfs/4e/automatismes/4e_A33_image.pdf",
      video: "https://www.youtube.com/watch?v=t1jBJZfNIfE",
      entrainement: "https://mathalea.fr/?uuid=19812&id=5G4A&v=eleve&es=211100000"
    },
    {
      titre: "A34 : les boucles sous scratch",
      image: "pdfs/4e/automatismes/4e_A34_image.pdf",
      video: "https://www.youtube.com/watch?v=qsClC4vSl9E",
      entrainement: "https://mathalea.fr/?uuid=e9cad&id=6I1B-6&i=1&uuid=33c9b&id=3AutoI01&i=1&uuid=af3c8&id=can5A-01&i=1&uuid=8ded2&id=4I1-2&i=1&numerique=1&v=eleve&es=211100000"
    },
    {
      titre: "A35 : trouver tous les diviseurs d'un nombre",
      image: "pdfs/4e/automatismes/4e_A35_image.pdf",
      video: "https://www.youtube.com/shorts/Vh7Pbsxl0dE",
      entrainement: "https://mathalea.fr/?uuid=108ab&id=CM2N1I&n=5&d=10&i=1&cd=1&tip=0&numerique=1&v=eleve&es=211100000"
    },
    {
      titre: "A36 : développer pour calculer",
      image: "pdfs/4e/automatismes/4e_A36_image.pdf",
      video: "https://youtube.com/shorts/FgeR9saMHnw?si=HtpCRAJHjhsj0Ho-",
      entrainement: "https://mathalea.fr/?uuid=86fa8&id=5N1H&n=4&d=10&s=2&s2=4&s3=3&s4=4&cd=1&tip=0&v=eleve&es=221100000"
    },
    {
      titre: "A37 : les variables sous scratch",
      image: "pdfs/4e/automatismes/4e_A37_image.pdf",
      video: "https://www.youtube.com/watch?v=ulVpwvx4zug",
      entrainement: "https://mathsmentales.net/wall.html?a=iATlCU,fs=serif,t=&p=0~t=Diapo%201~c=1~o=true~d=normal~at=10~sl=0_i=5AA5~t=0~n=4"
    },
    {
      titre: "A38",
      image: "pdfs/4e/automatismes/4e_A38_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A39",
      image: "pdfs/4e/automatismes/4e_A39_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A40",
      image: "pdfs/4e/automatismes/4e_A40_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A41",
      image: "pdfs/4e/automatismes/4e_A41_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A42",
      image: "pdfs/4e/automatismes/4e_A42_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A43",
      image: "pdfs/4e/automatismes/4e_A43_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A44",
      image: "pdfs/4e/automatismes/4e_A44_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A45",
      image: "pdfs/4e/automatismes/4e_A45_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A46",
      image: "pdfs/4e/automatismes/4e_A46_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A47",
      image: "pdfs/4e/automatismes/4e_A47_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A48",
      image: "pdfs/4e/automatismes/4e_A48_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A49",
      image: "pdfs/4e/automatismes/4e_A49_image.pdf",
      video: "",
      entrainement: ""
    },
    {
      titre: "A50",
      image: "pdfs/4e/automatismes/4e_A50_image.pdf",
      video: "",
      entrainement: ""
    }
  ]
};

/*
  MATERIEL_LINKS — un lien "Matériel" par niveau, affiché en haut de la page
  du niveau, au-dessus du premier chapitre.
*/
const MATERIEL_LINKS = {
  "6e": "pdfs/6e/6e_materiel.html",
  "5e": "pdfs/5e/5e_materiel.html",
  "4e": "pdfs/4e/4e_materiel.html"
};

/*
  EXTRA_LINKS — fichiers/liens affichés sur la page d'accueil,
  au même endroit que 6e / 5e / 4e (ex: formulaire, planning, ressource commune).
  Ajoute ou retire un bloc { ... } selon besoin, même logique que les chapitres :
  - "fichier" peut être un PDF (pdfs/...) ou un lien complet (https://...)
*/
const EXTRA_LINKS = [
  {
    titre: "Bracelets d'autonomie",
    fichier: "pdfs/bracelets-autonomie.pdf"
  },
    {
    titre: "Je n'arrive pas à faire un exercice",
    fichier: "pdfs/affiche_recherche.pdf"
  }
];
