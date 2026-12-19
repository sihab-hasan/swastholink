import type { Metadata } from "next"

import { SearchPage } from "@/features/search"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Search",
  description:
    "Search professionals, organizations, specialties, services, tests and packages.",
  path: "/search",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <SearchPage searchParams={await searchParams} />
}
