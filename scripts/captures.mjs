/*
 * Prend les captures d'une application décrite dans captures-auto/<nom>.json
 * et remplace les images du site. Usage : node scripts/captures.mjs studynk
 * Les identifiants du compte de démonstration viennent des variables d'environnement.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const APPAREILS = {
  ordinateur: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.6, isMobile: false, hasTouch: false },
  telephone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const nom = process.argv[2];
if (!nom) throw new Error("Préciser l'application, par exemple : node scripts/captures.mjs studynk");
const config = JSON.parse(fs.readFileSync(path.join("captures-auto", `${nom}.json`), "utf8"));
const email = process.env[config.identifiants.email];
const motDePasse = process.env[config.identifiants.motDePasse];
const ecrans = config.ecrans.filter((ecran) => ecran.chemin);

if (ecrans.length === 0) {
  console.log(`${config.nom} : aucun écran avec un chemin, rien à faire.`);
  process.exit(0);
}
if (!email || !motDePasse) {
  console.log(`${config.nom} : identifiants absents (${config.identifiants.email}, ${config.identifiants.motDePasse}), rien n'est remplacé.`);
  process.exit(0);
}

// Un champ mot de passe visible = on est sur la page de connexion.
const surConnexion = async (page) => (await page.locator('input[type="password"]:visible').count()) > 0;

async function connecter(contexte) {
  const page = await contexte.newPage();
  await page.goto(config.adresse, { waitUntil: "networkidle" });
  // Page d'accueil publique : suivre le lien « Sign in » / « Se connecter » jusqu'au formulaire.
  if (!(await surConnexion(page))) {
    const entree = page.getByRole("link", { name: /^(sign in|log in|se connecter|connexion)$/i })
      .or(page.getByRole("button", { name: /^(sign in|log in|se connecter|connexion)$/i }))
      .first();
    if (await entree.count()) {
      await entree.click();
      await page.locator('input[type="password"]').first().waitFor({ timeout: 15000 }).catch(() => {});
    }
  }
  if (await surConnexion(page)) {
    await page.locator('input[type="email"], input[name*="mail" i], input[autocomplete="username"]').first().fill(email);
    await page.locator('input[type="password"]').first().fill(motDePasse);
    // Le bouton de connexion du formulaire s'il existe, sinon la touche Entrée.
    const bouton = page
      .locator('form:has(input[type="password"])')
      .locator('button[type="submit"], input[type="submit"], button:not([type])')
      .or(page.getByRole("button", { name: /sign in|log in|connexion|se connecter/i }))
      .first();
    if (await bouton.count()) await bouton.click();
    else await page.locator('input[type="password"]').first().press("Enter");
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    if (await surConnexion(page)) throw new Error(`${config.nom} : la connexion du compte de démonstration a échoué.`);
  } else {
    throw new Error(`${config.nom} : formulaire de connexion introuvable, rien n'est remplacé.`);
  }
  await page.close();
}

const navigateur = await chromium.launch();
let remplacees = 0;
let gardees = 0;
try {
  const contextes = {};
  for (const appareil of new Set(ecrans.map((ecran) => ecran.appareil))) {
    if (!APPAREILS[appareil]) throw new Error(`Appareil inconnu : ${appareil}`);
    contextes[appareil] = await navigateur.newContext({ ...APPAREILS[appareil], locale: "fr-FR", reducedMotion: "reduce" });
    await connecter(contextes[appareil]);
  }

  for (const ecran of ecrans) {
    const page = await contextes[ecran.appareil].newPage();
    try {
      const reponse = await page.goto(new URL(ecran.chemin, config.adresse).href, { waitUntil: "networkidle" });
      await page.waitForTimeout(1500);
      if (!reponse || reponse.status() >= 400 || (await surConnexion(page))) {
        console.log(`Gardée : ${ecran.fichier} (${ecran.legende}), page en erreur ou de connexion.`);
        gardees++;
        continue;
      }
      const image = await page.screenshot({ type: "png" });
      await sharp(image).webp({ quality: 82 }).toFile(ecran.fichier);
      console.log(`Remplacée : ${ecran.fichier} (${ecran.legende})`);
      remplacees++;
    } catch (erreur) {
      console.log(`Gardée : ${ecran.fichier} (${ecran.legende}), ${erreur.message.split("\n")[0]}`);
      gardees++;
    } finally {
      await page.close();
    }
  }
} finally {
  await navigateur.close();
}
console.log(`${config.nom} : ${remplacees} capture(s) remplacée(s), ${gardees} gardée(s).`);
