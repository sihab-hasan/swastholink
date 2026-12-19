import { Brain, HeartPulse, Stethoscope, Sparkles } from "lucide-react"
import { Container } from "@swastholink/ui/components/container"
import { PageIntro } from "@/components/common/page-intro"
import { SpecialtyList } from "./specialty-list"

type Props = {
  readonly searchParams: Record<string, string | string[] | undefined>
}

export function SpecialtiesPage({ searchParams }: Props) {
  return (
    <main className="min-h-screen bg-[#F5FAF7]">
      <Container size="xl" className="space-y-9 py-8 sm:py-10">
        <section className="relative isolate overflow-hidden rounded-[30px] border border-[#D6EAE0] bg-white shadow-[0_18px_55px_-35px_rgba(7,60,55,0.28)]">
          <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#DDF5E8] opacity-80 blur-3xl" />
          <div className="relative grid items-center gap-4 px-6 py-8 sm:px-10 lg:grid-cols-2 lg:px-14">
            <div className="relative z-10 space-y-5">
              <PageIntro
                title="Explore medical specialties"
                description="Discover areas of medicine and explore the professionals who practise them. Find specialty information through the SwasthoLink directory."
                breadcrumb={[{ label: "Specialties" }]}
                eyebrow={
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF7EF] px-3 py-1.5 text-xs font-bold tracking-wide text-[#087E70]">
                    <Sparkles className="size-4" /> MEDICAL SPECIALTIES
                  </span>
                }
              />
              <div className="flex flex-wrap gap-2">
                {["Heart care", "Brain health", "Child health"].map((item) => (
                  <span key={item} className="rounded-full border border-[#DCEAE2] bg-[#F8FCF9] px-3 py-2 text-xs font-semibold text-[#47665B]">{item}</span>
                ))}
              </div>
              <p className="flex items-center gap-2 text-sm text-[#61756E]">
                <HeartPulse className="size-4 text-[#087E70]" />
                Explore listed areas of medical practice
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="absolute inset-8 rounded-full bg-[#CDEFE0] opacity-60 blur-3xl" />
              <svg
                viewBox="0 0 640 460"
                role="img"
                aria-label="Medical specialties illustration"
                className="relative h-auto w-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="specialties-bg" x1="80" y1="30" x2="550" y2="440">
                    <stop stopColor="#E8F9F0" />
                    <stop offset="1" stopColor="#CDEDE5" />
                  </linearGradient>
                </defs>
                <circle cx="320" cy="230" r="205" fill="url(#specialties-bg)" />
                <circle cx="320" cy="230" r="165" stroke="#9BDCC0" strokeWidth="2" strokeDasharray="8 10" />
                <rect x="180" y="83" width="280" height="300" rx="26" fill="white" stroke="#CDE8D9" strokeWidth="2" />
                <rect x="204" y="108" width="232" height="72" rx="16" fill="#087E70" />
                <path d="M320 125v38m-19-19h38" stroke="white" strokeWidth="8" strokeLinecap="round" />
                <rect x="205" y="198" width="105" height="76" rx="15" fill="#EAF7EF" />
                <circle cx="257" cy="229" r="19" fill="#C8EBDD" />
                <path d="M257 216v26m-13-13h26" stroke="#087E70" strokeWidth="4" strokeLinecap="round" />
                <path d="M229 257h56" stroke="#7DAA96" strokeWidth="5" strokeLinecap="round" />
                <rect x="330" y="198" width="105" height="76" rx="15" fill="#EEF2FF" />
                <path d="M367 216h30v27h-30z" stroke="#6C83C6" strokeWidth="3" />
                <path d="M373 210v12m18-12v12" stroke="#6C83C6" strokeWidth="3" strokeLinecap="round" />
                <path d="M352 257h60" stroke="#8D9BC7" strokeWidth="5" strokeLinecap="round" />
                <rect x="205" y="291" width="105" height="65" rx="15" fill="#FFF5E6" />
                <path d="M257 305c-17 0-25 20-12 33l12 10 12-10c13-13 5-33-12-33z" fill="#E8B65C" />
                <rect x="330" y="291" width="105" height="65" rx="15" fill="#EAF7EF" />
                <path d="M360 324h45m-22-22v44" stroke="#087E70" strokeWidth="5" strokeLinecap="round" />
                <circle cx="130" cy="160" r="28" fill="white" />
                <path d="M130 145v30m-15-15h30" stroke="#087E70" strokeWidth="6" strokeLinecap="round" />
                <circle cx="508" cy="295" r="30" fill="white" />
                <path d="M508 278v34m-17-17h34" stroke="#087E70" strokeWidth="6" strokeLinecap="round" />
                <path d="M477 93l7 15 15 7-15 7-7 15-7-15-15-7 15-7 7-15z" fill="#EABF62" />
                <circle cx="132" cy="348" r="7" fill="#0B987F" />
              </svg>
            </div>
          </div>
          <div className="h-1.5 bg-gradient-to-r from-[#073C37] via-[#0B9A82] to-[#B7EBD2]" />
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <Brain className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Discover medical fields</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Explore specialties across different areas of healthcare.</p>
          </article>
          <article className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
            <Stethoscope className="mb-3 size-6 text-[#087E70]" />
            <h2 className="font-semibold text-[#163D36]">Explore professionals</h2>
            <p className="mt-1 text-sm leading-6 text-[#718078]">Open a specialty to discover its related professional profiles.</p>
          </article>
        </section>

        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#163D36] sm:text-3xl">Browse specialties</h2>
            <p className="mt-2 text-sm text-[#718078]">Search the available medical specialty directory.</p>
          </div>
          <div className="rounded-[24px] border border-[#DCEAE2] bg-white p-3 shadow-sm sm:p-6">
            <SpecialtyList searchParams={searchParams} />
          </div>
        </section>
      </Container>
    </main>
  )
}
