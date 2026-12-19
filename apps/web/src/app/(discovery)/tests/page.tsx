import type { Metadata } from "next"
import { TestsPage } from "@/features/tests"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Tests",
  description: "Diagnostic and laboratory tests listed on SwasthoLink.",
  path: "/tests",
})

export default async function Page({
  searchParams,
}: {
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return <TestsPage searchParams={await searchParams} />
}
