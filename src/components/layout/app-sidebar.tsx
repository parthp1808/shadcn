import { useLayout } from '@/context/layout-provider'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
// import { AppTitle } from './app-title'
import { sidebarData } from './data/sidebar-data'
import { NavGroup } from './nav-group'
import { AppTitle } from './app-title'

export function AppSidebar({ showLogo = true }: { showLogo?: boolean }) {
  const { collapsible, variant, sidebarBg } = useLayout()
  const sidebarVariant = (variant === 'floating' || variant === 'inset') ? variant : 'sidebar'

  return (
    <Sidebar
      collapsible={collapsible}
      variant={sidebarVariant}
      style={sidebarBg ? { backgroundColor: sidebarBg } : undefined}
      className="top-16 h-[calc(100vh-4rem)]" // Offset by header height
    >
      {showLogo && (
        <SidebarHeader>
          <AppTitle />
        </SidebarHeader>
      )}
      <SidebarContent>
        {sidebarData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
