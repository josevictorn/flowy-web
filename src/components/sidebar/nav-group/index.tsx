import { Link, useLocation } from '@tanstack/react-router'
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import type { NavGroupProps } from './types'

export function NavGroup({ projects }: NavGroupProps) {
  const { pathname } = useLocation()

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.name} className="mx-1">
            <SidebarMenuButton asChild>
              <Link
                to={item.url}
                data-current={pathname === item.url}
                className=" data-[current=true]:font-semibold data-[current=true]:bg-sidebar-accent "
              >
                <item.icon />
                <span>{item.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
