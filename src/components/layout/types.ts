type User = {
  name: string
  email: string
  avatar: string
}

type BaseNavItem = {
  title: string
  badge?: string
  icon?: React.ElementType
  isReact?: boolean
}

type NavLink = BaseNavItem & {
  url: string
  items?: never
  external?: boolean
}

type NavCollapsible = BaseNavItem & {
  items: (BaseNavItem & { url: string; external?: boolean })[]
  url?: never
}

type NavItem = NavCollapsible | NavLink

type NavGroup = {
  title: string
  items: NavItem[]
}

type SidebarData = {
  user: User
  navGroups: NavGroup[]
}

export type { SidebarData, NavGroup, NavItem, NavCollapsible, NavLink }
