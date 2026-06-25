"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar"
import { RightRail } from "./right-rail"

export function DashboardShell({
  children,
  rightRail = true,
}: {
  children: React.ReactNode
  rightRail?: boolean
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setOpen(true)} />
        <div className="flex min-w-0 flex-1">
          <main className="min-w-0 flex-1 px-4 py-6 md:px-6 lg:px-8">{children}</main>
          {rightRail && <RightRail />}
        </div>
      </div>
    </div>
  )
}
