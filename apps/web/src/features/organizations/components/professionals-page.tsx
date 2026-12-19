import Image from "next/image"
import {
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Search,
  UsersRound,
  Sparkles,
} from "lucide-react"

import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { ProfessionalList } from "@/features/professionals/components/professional-list"

type ProfessionalsPageProps = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

const highlights = [
  {
    icon: Stethoscope,
    title: "Healthcare professionals",
    description: "Browse doctors, nurses, pharmacists and other professionals.",
  },
  {
    icon: Search,
    title: "Specialty discovery",
    description: "Explore professionals by profession and available specialty filters.",
  },
  {
    icon: ShieldCheck,
    title: "Professional information",
    description: "Review the profile information provided in the directory.",
  },
]

export function ProfessionalsPage({ searchParams }: ProfessionalsPageProps) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-10 py-7 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D6EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#DDF5E8] opacity-80 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-10 size-72 rounded-full bg-[#E2F5F0] blur-3xl" />

          <div className="relative grid items-center gap-3 px-6 py-8 sm:px-10 sm:py-11 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
            <div className="relative z-10 space-y-6">
              <PageIntro
                title="Find the right healthcare professional"
                description="Discover doctors, nurses, pharmacists and other healthcare professionals. Browse available profiles and narrow your search by profession and specialty."
                breadcrumb={[{ label: "Professionals" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#CDEBDD] bg-[#EAF7EF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-3.5" />
                    HEALTHCARE PROFESSIONAL DIRECTORY
                  </span>
                }
              />

              <div className="flex flex-wrap gap-2">
                {["Doctors", "Nurses", "Pharmacists", "Other professionals"].map(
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
                <HeartPulse className="size-4 shrink-0 text-[#0A927D]" />
                <span>Explore professional profiles and specialties</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[490px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <Image
                src="/illustrations/discovery/professionals-hero.svg"
                alt="Illustration of a doctor and healthcare professionals"
                width={640}
                height={500}
                priority
                className="relative h-auto w-full drop-shadow-sm"
              />
            </div>
          </div>

          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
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
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#087E70]">
              <UsersRound className="size-4" />
              EXPLORE THE DIRECTORY
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">
              Browse healthcare professionals
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
              Search professionals, explore profession categories and filter
              by available specialties.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <ProfessionalList searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
