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

export function AppSidebar() {
  const { collapsible, variant, sidebarBg } = useLayout()
  const sidebarVariant = variant === 'navbar-single' || variant === 'navbar-dual' ? 'inset' : variant
  return (
    <Sidebar 
      collapsible={collapsible} 
      variant={sidebarVariant}
      style={sidebarBg ? { backgroundColor: sidebarBg } : undefined}
    >
      <SidebarHeader>
        <AppTitle />
      </SidebarHeader>
      <SidebarContent>
        {sidebarData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
