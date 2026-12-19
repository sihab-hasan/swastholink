import type { Metadata } from "next"
import { OrganizationsPage } from "@/features/organizations"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Organizations",
  description:
    "Find hospitals, clinics, diagnostic centers and pharmacies.",
  path: "/organizations",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<
    Record<string, string | string[] | undefined>
  >
}) {
  return <OrganizationsPage searchParams={searchParams} />
}
