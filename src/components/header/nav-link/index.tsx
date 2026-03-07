import { Link, type LinkProps, useLocation } from '@tanstack/react-router'

export type NavLinkProps = LinkProps

export function NavLink(props: NavLinkProps) {
  const { pathname } = useLocation()

  return (
    <Link
      data-current={pathname === props.to}
      className="text-muted-foreground hover:text-foreground data-[current=true]:text-foreground flex items-center gap-1.5 text-xs font-medium relative pb-3 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:opacity-0 data-[current=true]:after:opacity-100 after:transition-opacity"
      {...props}
    />
  )
}
