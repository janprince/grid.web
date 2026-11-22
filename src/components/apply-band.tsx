import { KeepShare } from "./earnings";
import { ButtonLink, Container, NavyPanel } from "./ui";

/** The closing call to apply, on every GRID Pro page. */
export function ApplyBand({
  title = "Start getting jobs near you",
  service,
}: {
  title?: string;
  service?: string;
}) {
  return (
    <NavyPanel id={`apply-${service ?? "all"}`}>
      <Container className="flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">
            {title}
          </h2>
          <p className="mt-2 text-[16px] text-on-navy-muted">
            It takes two minutes. No fee to join. You keep <KeepShare /> of
            every job.
          </p>
        </div>
        <ButtonLink
          href={service ? `/pro/apply?service=${service}` : "/pro/apply"}
          variant="onNavy"
          className="w-full sm:w-auto"
        >
          Apply now
        </ButtonLink>
      </Container>
    </NavyPanel>
  );
}
