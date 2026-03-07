import {
  Bell,
  ChartColumnBig,
  FileText,
  Handshake,
  Headset,
  Home,
  Settings2,
  UserStar,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { AccountMenu } from './account-menu'
import { NavGroup } from './nav-group'
import { TeamSwitcher } from './team-switcher'

export function AppSidebar() {
  const navData = {
    main: [
      {
        name: 'Início',
        url: '/dashboard',
        icon: Home,
      },
      {
        name: 'Clientes',
        url: '/clients',
        icon: UserStar,
      },
      {
        name: 'Propostas',
        url: '/proposals',
        icon: Handshake,
      },
      {
        name: 'Contratos',
        url: '/contracts',
        icon: FileText,
      },
      {
        name: 'Financeiro',
        url: '/financial',
        icon: ChartColumnBig,
      },
    ],
    footer: [
      {
        name: 'Configurações',
        url: '/dashboard',
        icon: Settings2,
      },
      {
        name: 'Ajuda',
        url: '/Dashboard',
        icon: Headset,
      },
    ],
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarMenu>
            <SidebarMenuItem key="notifications" className="mx-1">
              <SidebarMenuButton asChild className="">
                <Button variant="ghost" className="justify-start">
                  <Bell />
                  <span>Notificações</span>
                </Button>
              </SidebarMenuButton>
              <SidebarMenuBadge className="bg-red-500 rounded-full text-white peer-hover/menu-button:text-white">
                4
              </SidebarMenuBadge>
            </SidebarMenuItem>
            <Separator className="my-3" />
          </SidebarMenu>
        </SidebarGroup>

        <NavGroup projects={navData.main} />
      </SidebarContent>

      <SidebarFooter>
        <NavGroup projects={navData.footer} />
        <AccountMenu />
      </SidebarFooter>
    </Sidebar>
  )
}
