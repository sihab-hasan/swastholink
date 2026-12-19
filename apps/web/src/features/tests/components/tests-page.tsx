import Image from "next/image"
import { FlaskConical, Microscope, ShieldCheck, Sparkles } from "lucide-react"
import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { TestList } from "./test-list"

type Props = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

export function TestsPage({ searchParams }: Props) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-9 py-8 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D6EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#DDF5E8] opacity-80 blur-3xl" />
          <div className="relative grid items-center gap-4 px-6 py-8 sm:px-10 lg:grid-cols-2 lg:px-14">
            <div className="relative z-10 space-y-5">
              <PageIntro
                title="Discover diagnostic and laboratory tests"
                description="Explore diagnostic and laboratory tests listed on SwasthoLink. Review available test information and specimen requirements."
                breadcrumb={[{ label: "Tests" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-3 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-4" /> DIAGNOSTIC DISCOVERY
                  </span>
                }
              />
              <div className="flex flex-wrap gap-2">
                {["Laboratory tests", "Blood tests", "Imaging"].map((item) => (
                  <span key={item} className="rounded-full border border-[#DCEAE2] bg-[#F8FCF9] px-3 py-2 text-xs font-semibold text-[#47665B]">{item}</span>
                ))}
              </div>
              <p className="flex items-center gap-2 text-sm text-[#61756E]">
                <FlaskConical className="size-4 text-[#087E70]" />
                Explore listed diagnostic test information
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <Image src="/illustrations/discovery/tests-hero.svg" alt="Diagnostic laboratory tests illustration" width={640} height={460} priority className="relative h-auto w-full" />
            </div>
          </div>
          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <Microscope className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Explore diagnostic tests</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Browse laboratory and diagnostic test listings.</p>
          </article>
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <ShieldCheck className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Test information</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Review available details, including specimen information where supplied.</p>
          </article>
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">Browse diagnostic tests</h2>
            <p className="mt-2 text-sm text-[#718078]">Search and explore the available test directory.</p>
          </div>
          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <TestList searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
