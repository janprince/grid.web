import { site } from "@/lib/site";

/** The way to GRID on Google Play. White, for navy surfaces, unless [navy]. */
export function PlayLink({ navy = false }: { navy?: boolean }) {
  return (
    <a className={navy ? "action" : "action play"} href={site.play}>
      <svg aria-hidden="true" viewBox="0 0 24 26" width="22" height="24">
        <path fill="#4285F4" d="M1 1L14 13 1 25Z" />
        <path fill="#34A853" d="M1 1Q2 0 4 1L18 9 14 13Z" />
        <path fill="#FBBC04" d="M14 13L18 9 23 12Q24 13 23 14L18 17Z" />
        <path fill="#EA4335" d="M1 25L14 13 18 17 4 25Q2 26 1 25" />
      </svg>
      Get it on Google Play
    </a>
  );
}
