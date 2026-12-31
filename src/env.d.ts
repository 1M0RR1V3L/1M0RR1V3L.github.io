// Os tipos do plugin de PWA ficam em um pacote interno dele, que o pnpm não expõe.
declare module "virtual:pwa-register" {
  export function registerSW(options?: { onNeedRefresh?: () => void }): (reloadPage?: boolean) => Promise<void>;
}
