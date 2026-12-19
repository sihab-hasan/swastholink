import Image from "next/image"
import { Container } from "@swastholink/ui/components/container"
import { Building2, HeartPulse, MapPin, Search } from "lucide-react"
import { PageIntro } from "@/components/common/page-intro"
import { OrganizationList } from "./organization-list"

type OrganizationsPageProps = {
  readonly searchParams: Promise<
    Record<string, string | string[] | undefined>
  >
}

const organizationTypes = [
  "Hospitals",
  "Clinics",
  "Diagnostic centers",
  "Pharmacies",
  "Telehealth providers",
]

export async function OrganizationsPage({
  searchParams,
}: OrganizationsPageProps) {
  return (
    <main className="min-h-screen bg-[#F7FAF8]">
      <Container size="xl" className="space-y-10 py-8 sm:py-12">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[28px] border border-[#DCE8E1] bg-white shadow-sm">
          <div className="grid items-center gap-8 px-6 py-9 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14 lg:py-12">
            <div className="relative z-10 space-y-6">
              <PageIntro
                title="Find trusted healthcare organizations"
                description="Explore hospitals, clinics, diagnostic centers and pharmacies listed on SwasthoLink. Discover healthcare providers in one place."
                breadcrumb={[{ label: "Organizations" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF5EE] px-3 py-1.5 text-xs font-semibold text-[#087E70]">
                    <HeartPulse className="size-4" aria-hidden="true" />
                    Healthcare directory
                  </span>
                }
              />

              <div className="flex flex-wrap gap-2">
                {organizationTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-[#DCE8E1] bg-[#F7FAF8] px-3 py-2 text-xs font-medium text-[#47665B]"
                  >
                    {type}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-[#61756E]">
                <MapPin className="size-4 shrink-0 text-[#087E70]" />
                <span>Explore healthcare providers by location</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px]">
              <div className="absolute -inset-5 rounded-full bg-[#EAF5EE] blur-2xl" />
              <Image
                src="/illustrations/discovery/organizations-hero.svg"
                alt="Illustration of a healthcare organization"
                width={560}
                height={420}
                priority
                className="relative h-auto w-full"
              />
            </div>
          </div>

          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#087E70] to-[#B7EBD2]" />
        </section>

        {/* Directory introduction */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#EAF5EE] text-[#087E70]">
              <Building2 className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-[#163D36]">
                Browse organizations
              </h2>
              <p className="text-sm text-[#61756E]">
                Search and filter available healthcare organizations.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE8E1] bg-white p-3 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#47665B]">
              <Search className="size-4 text-[#087E70]" />
              Find an organization
            </div>

            <OrganizationList searchParams={await searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
