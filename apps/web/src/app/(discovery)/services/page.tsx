import type { Metadata } from "next"
import { ServicesPage } from "@/features/services"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description: "Healthcare services offered by organizations and professionals on SwasthoLink.",
  path: "/services",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <ServicesPage searchParams={await searchParams} />
}
