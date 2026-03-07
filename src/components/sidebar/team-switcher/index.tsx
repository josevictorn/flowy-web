import { ChevronsUpDown, Plus } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { auth } from '@/lib/auth'

function getInitials(name?: string | null) {
  if (!name) {
    return ''
  }

  const parts = name.trim().split(/\s+/)

  if (parts.length === 1) {
    const s = parts[0]
    const firstTwo = s.slice(0, 2).toUpperCase()
    return firstTwo.padEnd(2, s[0]?.toUpperCase() ?? '')
  }

  const first = parts[0][0] ?? ''
  const last = parts[parts.length - 1][0] ?? ''

  return (first + last).toUpperCase()
}

export function TeamSwitcher() {
  const { isMobile } = useSidebar()

  const { data: teams } = auth.useListOrganizations()
  const { data: activeTeam } = auth.useActiveOrganization()

  async function handleSetActiveTeam(teamId: string) {
    await auth.organization.setActive({ organizationId: teamId })
    return
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar>
                <AvatarImage
                  src={activeTeam?.logo ?? undefined}
                  alt={activeTeam?.name}
                />
                <AvatarFallback className="bg-primary text-white">
                  {getInitials(activeTeam?.name)}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeTeam?.name}</span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
            align="start"
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Organizações
            </DropdownMenuLabel>
            {teams?.map((team, index) => (
              <DropdownMenuItem
                key={team.id}
                onClick={() => handleSetActiveTeam(team.id)}
                className="gap-2 p-2"
              >
                <Avatar className="size-6">
                  <AvatarImage src={team.logo ?? undefined} alt={team.name} />
                  <AvatarFallback className="text-xs">
                    {getInitials(team.name)}
                  </AvatarFallback>
                </Avatar>
                {team.name}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 p-2">
              <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                <Plus className="size-4" />
              </div>
              <div className="font-medium text-muted-foreground">
                Adicionar organização
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
