/// <reference types="vite/client" />

/** Build-time settings, read from the environment (see src/app/google.ts). */
interface ImportMetaEnv {
  readonly VITE_GOOGLE_TAG_ID?: string;
  readonly VITE_GOOGLE_ADS_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
