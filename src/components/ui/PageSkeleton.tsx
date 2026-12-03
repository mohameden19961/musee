import { Header } from "@/components/layout/Header";
import { Container } from "@/components/layout/Container";

/** Museum-styled placeholder shown while a room or exhibit streams in. */
export function PageSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-[#101827] text-white" aria-busy="true">
      <Header tone="dark" />
      <main className="flex-1 py-10">
        <Container>
          <p className="sr-only" role="status">
            Chargement… / Loading…
          </p>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12" aria-hidden="true">
            <div className="h-[320px] animate-pulse rounded-[4px] bg-[#27364B] lg:col-span-6 lg:h-[560px]" />
            <div className="space-y-4 lg:col-span-6">
              <div className="h-4 w-40 animate-pulse rounded bg-[#27364B]" />
              <div className="h-14 w-4/5 animate-pulse rounded bg-[#27364B]" />
              <div className="h-5 w-3/5 animate-pulse rounded bg-[#27364B]" />
              <div className="mt-8 h-32 animate-pulse rounded bg-[#27364B]/70" />
              <div className="h-32 animate-pulse rounded bg-[#27364B]/70" />
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
