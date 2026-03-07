import {
  ChartColumnBig,
  Eclipse,
  FileText,
  Handshake,
  Home,
  UserStar,
} from 'lucide-react'
import { Separator } from '../ui/separator'
import { AccountMenu } from './account-menu'
import { ModeToggle } from './mode-toggle'
import { NavLink } from './nav-link'
import { TeamSwitcher } from './team-switcher'

export function Header() {
  return (
    <header className="border-b flex items-center flex-col justify-between pt-6">
      <div className="flex items-center justify-between w-full mb-5 px-6">
        <div className="flex items-center gap-5 w-full">
          <Eclipse className="size-6 " />

          <Separator orientation="vertical" />

          <TeamSwitcher />
        </div>
        <div className="flex gap-3">
          <ModeToggle />
          <AccountMenu />
        </div>
      </div>
      <nav className="flex gap-6 justify-start w-full overflow-auto no-scrollbar px-6">
        <NavLink to="/dashboard">
          <Home className="size-4" />
          Início
        </NavLink>
        <NavLink to="/clients">
          <UserStar className="size-4" />
          Clientes
        </NavLink>
        <NavLink to="/proposals">
          <Handshake className="size-4" />
          Propostas
        </NavLink>
        <NavLink to="/contracts">
          <FileText className="size-4" />
          Contratos
        </NavLink>
        <NavLink to="/financial">
          <ChartColumnBig className="size-4" />
          Financeiro
        </NavLink>
      </nav>
    </header>
  )
}
