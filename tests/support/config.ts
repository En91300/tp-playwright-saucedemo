import 'dotenv/config';

/** URL du site testé (surchargeable par variable d'environnement). */
export const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';

/** Navigateur visible si HEADED=1 (pratique en local pour la démonstration). */
export const HEADED = process.env.HEADED === '1';

/**
 * Mot de passe des comptes de démonstration.
 * Il n'est JAMAIS écrit dans le dépôt : en local il vient du fichier .env,
 * en CI du secret GitHub Actions SAUCE_PASSWORD.
 */
export function getPassword(): string {
  const password = process.env.SAUCE_PASSWORD;
  if (!password) {
    throw new Error(
      'Variable SAUCE_PASSWORD absente : créez un fichier .env (voir .env.example) ou le secret GitHub Actions SAUCE_PASSWORD.'
    );
  }
  return password;
}
