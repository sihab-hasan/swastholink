import type { Metadata } from "next"

import { ProfessionalsPage } from "@/features/professionals"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Professionals",
  description:
    "Find doctors, nurses, pharmacists and other healthcare professionals.",
  path: "/professionals",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <ProfessionalsPage searchParams={await searchParams} />
}
