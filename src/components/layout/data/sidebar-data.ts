import {
  LayoutDashboard,
  ListTodo,
  HelpCircle,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Status Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'CORA',
          url: '/overruns',
          icon: ListTodo,
          external: true,
        },
      ],
    },
    {
      title: 'Reports',
      items: [
        {
          title: 'Exposure Report',
          url: '/exposure_report',
          icon: ListTodo,
          external: true,
        },
        {
          title: 'Risk Appetite Report',
          url: '/risk_appetite_report',
          icon: ListTodo,
          external: true,
        },
        {
          title: 'Trades Report',
          url: '/trades_report',
          icon: ListTodo,
          // Keep this internal since we're on the trades_report page
        },
      ],
    },
    {
      title: 'Other',
      items: [
        {
          title: 'Help Center',
          url: '/help-center',
          icon: HelpCircle,
          external: true,
        },
      ],
    },
  ],
}
