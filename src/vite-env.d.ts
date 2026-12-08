/// <reference types="vite/client" />

/**
 * Variables de entorno del formulario de contacto (EmailJS).
 * Son opcionales a propósito: si faltan, el formulario muestra el error en vez de romper.
 */
interface ImportMetaEnv {
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
