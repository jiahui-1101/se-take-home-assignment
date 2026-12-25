import { en } from './text/en';

/** Every component gets its words from here, so that the app can speak more languages later. */
export function useLanguage() {
  return { text: en };
}
