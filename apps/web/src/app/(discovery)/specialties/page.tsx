import type { Metadata } from "next"
import { SpecialtiesPage } from "@/features/specialties"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Specialties",
  description: "Browse medical specialties and the professionals who practise them.",
  path: "/specialties",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <SpecialtiesPage searchParams={await searchParams} />
}
