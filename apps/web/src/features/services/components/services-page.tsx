import Image from "next/image"
import { HeartPulse, Stethoscope, ShieldCheck, Sparkles } from "lucide-react"
import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { ServiceList } from "./service-list"

type Props = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

export function ServicesPage({ searchParams }: Props) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-9 py-8 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D6EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#DDF5E8] opacity-80 blur-3xl" />
          <div className="relative grid items-center gap-4 px-6 py-8 sm:px-10 lg:grid-cols-2 lg:px-14">
            <div className="relative z-10 space-y-5">
              <PageIntro
                title="Healthcare services for every stage of care"
                description="Explore healthcare services offered by organizations and professionals on SwasthoLink. Discover available care options in one place."
                breadcrumb={[{ label: "Services" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-3 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-4" /> HEALTHCARE SERVICES
                  </span>
                }
              />
              <div className="flex flex-wrap gap-2">
                {["Consultations", "Vaccination", "Home care"].map((item) => (
                  <span key={item} className="rounded-full border border-[#DCEAE2] bg-[#F8FCF9] px-3 py-2 text-xs font-semibold text-[#47665B]">{item}</span>
                ))}
              </div>
              <p className="flex items-center gap-2 text-sm text-[#61756E]">
                <HeartPulse className="size-4 text-[#087E70]" />
                Explore services listed by healthcare providers
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <Image src="/illustrations/discovery/services-hero.svg" alt="Healthcare services illustration" width={640} height={460} priority className="relative h-auto w-full" />
            </div>
          </div>
          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <Stethoscope className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Explore care options</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Browse the healthcare services currently listed in the directory.</p>
          </article>
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <ShieldCheck className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Provider information</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Review the information supplied for each listed service.</p>
          </article>
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">Browse healthcare services</h2>
            <p className="mt-2 text-sm text-[#718078]">Search and explore services using the directory filters.</p>
          </div>
          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <ServiceList searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
