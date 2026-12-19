import Image from "next/image"
import {
  ArrowRight,
  CheckCircle2,
  HeartPulse,
  PackageCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { PackageList } from "@/features/packages/components/package-list"

type PackagesPageProps = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

const benefits = [
  {
    icon: PackageCheck,
    title: "Bundled healthcare",
    description: "Explore healthcare services and tests grouped into packages.",
  },
  {
    icon: ShieldCheck,
    title: "Provider information",
    description: "Review package details and provider information before choosing.",
  },
  {
    icon: HeartPulse,
    title: "Care made simpler",
    description: "Compare available healthcare packages in one directory.",
  },
]

export function PackagesPage({ searchParams }: PackagesPageProps) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-10 py-7 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D8EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-[#DDF5E8] opacity-70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-[#E3F3F0] blur-3xl" />

          <div className="relative grid items-center gap-5 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
            <div className="relative z-10 space-y-6">
              <PageIntro
                title="Healthcare packages, made simpler"
                description="Explore bundled health checkups, diagnostic tests and care packages from healthcare providers. Compare the available details and find a package that suits your needs."
                breadcrumb={[{ label: "Packages" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#CDEBDD] bg-[#EAF7EF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-3.5" />
                    SMARTER HEALTHCARE DISCOVERY
                  </span>
                }
              />

              <div className="flex flex-wrap gap-2.5">
                {["Health checkups", "Diagnostic tests", "Care bundles"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#DCEAE2] bg-[#F8FCF9] px-3.5 py-2 text-xs font-semibold text-[#47665B] sm:text-sm"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>

              <div className="flex items-center gap-2 text-sm text-[#61756E]">
                <CheckCircle2 className="size-4 shrink-0 text-[#0A927D]" />
                <span>Browse package information from listed providers</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[490px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <Image
                src="/illustrations/discovery/packages-hero.svg"
                alt="Healthcare package cards with medical symbols"
                width={640}
                height={500}
                priority
                className="relative h-auto w-full drop-shadow-sm"
              />
              <div className="absolute bottom-5 right-1 hidden items-center gap-2 rounded-2xl border border-[#DCEAE2] bg-white/95 px-4 py-3 shadow-lg sm:flex">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#E6F7EE] text-[#087E70]">
                  <HeartPulse className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#163D36]">
                    Your health matters
                  </p>
                  <p className="text-[11px] text-[#71867D]">
                    Discover care options
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-[#DCEAE2] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#B8DDCB] hover:shadow-lg hover:shadow-[#073C37]/5"
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-[#EAF7EF] text-[#087E70] transition-colors group-hover:bg-[#087E70] group-hover:text-white">
                <Icon className="size-5" />
              </div>
              <h2 className="font-semibold text-[#163D36]">{title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-[#718078]">
                {description}
              </p>
            </article>
          ))}
        </section>

        <section className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#087E70]">
                <PackageCheck className="size-4" />
                EXPLORE THE DIRECTORY
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">
                Available health packages
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
                Search, sort and explore packages using the available directory
                information.
              </p>
            </div>
            <div className="hidden items-center gap-2 text-sm font-medium text-[#087E70] sm:flex">
              Explore packages
              <ArrowRight className="size-4" />
            </div>
          </div>

          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <PackageList searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
