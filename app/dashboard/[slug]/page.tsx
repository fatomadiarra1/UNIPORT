import { notFound } from "next/navigation"
import { modules, moduleBySlug } from "@/lib/modules"
import { ModuleView } from "@/components/dashboard/module-view"

export function generateStaticParams() {
  return modules.filter((m) => m.slug !== "dashboard").map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const m = moduleBySlug(slug)
  return { title: m ? `${m.label} — UNIPORT` : "UNIPORT" }
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const module = moduleBySlug(slug)
  if (!module || module.slug === "dashboard") notFound()
  return <ModuleView slug={slug} />
}
