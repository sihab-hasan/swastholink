import Image from "next/image"
import {
  Search,
  HeartPulse,
  Building2,
  Stethoscope,
  FlaskConical,
  PackageCheck,
  Sparkles,
} from "lucide-react"

import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { SearchResults } from "@/features/search/components/search-results"

type SearchPageProps = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

const categories = [
  { label: "Professionals", icon: Stethoscope },
  { label: "Organizations", icon: Building2 },
  { label: "Services", icon: HeartPulse },
  { label: "Tests", icon: FlaskConical },
  { label: "Packages", icon: PackageCheck },
]

export function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-10 py-7 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D6EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#DDF5E8] opacity-80 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-10 size-72 rounded-full bg-[#E2F5F0] blur-3xl" />

          <div className="relative grid items-center gap-3 px-6 py-8 sm:px-10 sm:py-11 lg:grid-cols-[1.05fr_0.95fr] lg:px-14">
            <div className="relative z-10 space-y-6">
              <PageIntro
                title="One search. Better healthcare discovery."
                description="Find healthcare professionals, organizations, specialties, services, tests and packages from one convenient search experience."
                breadcrumb={[{ label: "Search" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#CDEBDD] bg-[#EAF7EF] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-3.5" />
                    SWASTHOLINK DISCOVERY
                  </span>
                }
              />

              <div className="flex flex-wrap gap-2">
                {categories.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCEAE2] bg-[#F8FCF9] px-3 py-2 text-xs font-semibold text-[#47665B] sm:text-sm"
                  >
                    <Icon className="size-3.5 text-[#087E70]" />
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-[#61756E]">
                <Search className="size-4 shrink-0 text-[#0A927D]" />
                <span>Search across the healthcare directory</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[490px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <Image
                src="/illustrations/discovery/search-hero.svg"
                alt="Healthcare directory search illustration"
                width={640}
                height={500}
                priority
                className="relative h-auto w-full drop-shadow-sm"
              />
            </div>
          </div>

          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="space-y-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#087E70]">
              <Search className="size-4" />
              SEARCH HEALTHCARE
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">
              Explore healthcare services
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#718078]">
              Search by name or keyword and narrow down your results by
              category.
            </p>
          </div>

          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <SearchResults searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
