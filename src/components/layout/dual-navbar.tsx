import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { sidebarData } from './data/sidebar-data'
import { useIsNavActive } from '@/hooks/use-nav-active'
import { Link } from '@/components/link'

export function DualNavbar() {
  const { checkIsActive } = useIsNavActive()

  return (
    <nav className="flex h-12 w-full items-center justify-center border-b bg-muted/20 px-4">
      <div className="flex items-center gap-3">
        {sidebarData.navGroups.map((group, groupIndex) => (
          <div key={group.title} className="flex items-center gap-3">
            {groupIndex > 0 && <Separator orientation="vertical" className="h-6" />}
            {group.items.map((item) => {
              const Icon = item.icon
              if (!Icon) return null
              const isActive = checkIsActive(item)
              return (
                <Link
                  key={item.url}
                  href={item.url as string}
                  isReact={item.isReact}
                  className={cn(
                    'flex items-center gap-2 px-3 py-1.5 rounded-md text-base font-semibold transition-all tracking-tight',
                    isActive
                      ? 'bg-primary text-primary-foreground font-bold shadow-sm hover:bg-primary/90 hover:text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <Icon className={cn("h-5 w-5", isActive && "fill-current")} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="whitespace-nowrap">{item.title}</span>
                </Link>
              )
            })}
          </div>
        ))}
      </div>
    </nav>
  )
}
