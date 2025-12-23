import { type ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import { Badge } from '../ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  type NavCollapsible,
  type NavItem,
  type NavLink,
  type NavGroup as NavGroupProps,
} from './types'
import { useIsNavActive } from '@/hooks/use-nav-active'
import { Link } from '@/components/link'

export function NavGroup({ title, items }: NavGroupProps) {
  const { state, isMobile } = useSidebar()
  const { checkIsActive } = useIsNavActive()

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const key = `${item.title}-${item.url}`

          if (!item.items)
            return <SidebarMenuLink key={key} item={item} checkIsActive={checkIsActive} />

          if (state === 'collapsed' && !isMobile)
            return (
              <SidebarMenuCollapsedDropdown key={key} item={item} checkIsActive={checkIsActive} />
            )

          return <SidebarMenuCollapsible key={key} item={item} checkIsActive={checkIsActive} />
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

function NavBadge({ children }: { children: ReactNode }) {
  return <Badge className='rounded-full px-1 py-0 text-xs'>{children}</Badge>
}

function SidebarMenuLink({ item, checkIsActive }: { item: NavLink; checkIsActive: (item: NavItem) => boolean }) {
  const { setOpenMobile } = useSidebar()
  const isActive = checkIsActive(item)

  const content = (
    <>
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-primary rounded-r-full" />
      )}
      {item.icon && <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive && "fill-current")} />}
      <span className={cn("tracking-tight transition-all", isActive ? "font-bold" : "font-semibold text-muted-foreground group-hover:text-foreground")}>
        {item.title}
      </span>
      {item.badge && <NavBadge>{item.badge}</NavBadge>}
    </>
  )

  return (
    <SidebarMenuItem className="group relative px-2">
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
      >
        <Link href={item.url as string} isReact={item.isReact} onClick={() => setOpenMobile(false)}>
          {content}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function SidebarMenuCollapsible({
  item,
  checkIsActive,
}: {
  item: NavCollapsible
  checkIsActive: (item: NavItem, mainNav?: boolean) => boolean
}) {
  const { setOpenMobile } = useSidebar()
  const isActive = checkIsActive(item, true)

  return (
    <Collapsible
      asChild
      defaultOpen={isActive}
      className='group/collapsible'
    >
      <SidebarMenuItem className="group relative px-2">
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title} isActive={isActive}>
            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-primary rounded-r-full" />
            )}
            {item.icon && <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive && "fill-current")} />}
            <span className={cn("tracking-tight transition-all", isActive ? "font-bold" : "font-semibold text-muted-foreground group-hover:text-foreground")}>
              {item.title}
            </span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            <ChevronRight className='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 rtl:rotate-180' />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent className='CollapsibleContent'>
          <SidebarMenuSub>
            {item.items.map((subItem) => {
              const isSubActive = checkIsActive(subItem)
              return (
                <SidebarMenuSubItem key={subItem.title} className="group/sub">
                  <SidebarMenuSubButton
                    asChild
                    isActive={isSubActive}
                  >
                    <Link
                      href={subItem.url as string}
                      isReact={subItem.isReact}
                      onClick={() => setOpenMobile(false)}
                      className="flex items-center gap-2"
                    >
                      {subItem.icon && <subItem.icon size={18} strokeWidth={isSubActive ? 2.5 : 2} />}
                      <span className={cn(isSubActive ? "font-bold" : "font-medium text-muted-foreground group-hover/sub:text-foreground")}>
                        {subItem.title}
                      </span>
                      {subItem.badge && <NavBadge>{subItem.badge}</NavBadge>}
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

function SidebarMenuCollapsedDropdown({
  item,
  checkIsActive,
}: {
  item: NavCollapsible
  checkIsActive: (item: NavItem) => boolean
}) {
  const isActive = checkIsActive(item)
  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={isActive}
          >
            {item.icon && <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive && "fill-current")} />}
            <span className="sr-only">{item.title}</span>
            <ChevronRight className='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side='right' align='start' sideOffset={4}>
          <DropdownMenuLabel>
            {item.title} {item.badge ? `(${item.badge})` : ''}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {item.items.map((sub) => {
            const isSubActive = checkIsActive(sub)
            return (
              <DropdownMenuItem key={`${sub.title}-${sub.url}`} asChild>
                <Link
                  href={sub.url as string}
                  isReact={sub.isReact}
                  className={cn(
                    "flex items-center gap-2",
                    isSubActive ? "bg-accent font-bold" : "font-medium"
                  )}
                >
                  {sub.icon && <sub.icon size={18} />}
                  <span className='max-w-52 text-wrap'>{sub.title}</span>
                  {sub.badge && (
                    <span className='ms-auto text-xs'>{sub.badge}</span>
                  )}
                </Link>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  )
}
