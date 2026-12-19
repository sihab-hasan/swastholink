import type { Metadata } from "next"

import { PackagesPage } from "@/features/packages"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Packages",
  description: "Health packages that bundle services and tests at one price.",
  path: "/packages",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <PackagesPage searchParams={await searchParams} />
}
