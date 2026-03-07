import type { LucideIcon } from 'lucide-react'

interface NavGroupProps {
  projects: {
    name: string
    url: string
    icon: LucideIcon
  }[]
}

export type { NavGroupProps }
