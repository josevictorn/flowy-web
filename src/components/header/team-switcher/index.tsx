import { ChevronsUpDown } from 'lucide-react'
import { auth } from '@/lib/auth'
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar'
import { Button } from '../../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu'

export function TeamSwitcher() {
  const { data: teams } = auth.useListOrganizations()
  const { data: activeTeam } = auth.useActiveOrganization()

  async function handleSetActiveTeam(teamId: string) {
    await auth.organization.setActive({ organizationId: teamId })
    return
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="lg"
          className="w-fit justify-between px-1.5 gap-3"
        >
          <div className="flex aspect-square items-center gap-2 rounded-md">
            <Avatar className="size-6">
              <AvatarImage
                src={activeTeam?.logo ?? undefined}
                alt={activeTeam?.name}
              />
              <AvatarFallback className="">CN</AvatarFallback>
            </Avatar>
            <span className="truncate font-medium max-w-28">
              {activeTeam?.name}
            </span>
          </div>
          <ChevronsUpDown className="opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-56"
        align="start"
        side="bottom"
        sideOffset={4}
      >
        <DropdownMenuLabel className="text-muted-foreground text-xs">
          Organizações
        </DropdownMenuLabel>
        {teams?.map((team) => (
          <DropdownMenuItem
            key={team.id}
            onClick={() => handleSetActiveTeam(team.id)}
            className="gap-2 p-2"
          >
            <Avatar className="size-6">
              <AvatarImage src={team.logo ?? undefined} alt={team.name} />
              <AvatarFallback className="">CN</AvatarFallback>
            </Avatar>
            {team.name}
            <DropdownMenuShortcut>⌘1</DropdownMenuShortcut>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
