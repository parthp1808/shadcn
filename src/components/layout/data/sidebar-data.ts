import {
  LayoutGrid,
  ScrollText,
  BarChart3,
  PieChart,
  ShieldCheck,
  LifeBuoy,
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
          icon: LayoutGrid,
          isReact: true,
        },
        {
          title: 'CORA',
          url: '/overruns',
          icon: ScrollText,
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
          icon: PieChart,
          external: true,
        },
        {
          title: 'Risk Appetite Report',
          url: '/risk_appetite_report',
          icon: ShieldCheck,
          external: true,
        },
        {
          title: 'Trades Report',
          url: '/trades_report',
          icon: BarChart3,
        },
        {
          title: 'Trades Report V2',
          url: '/trades_report_v2',
          icon: BarChart3,
          isReact: true,
          badge: 'NEW',
        },
      ],
    },
    {
      title: 'Other',
      items: [
        {
          title: 'Help Center',
          url: '/help-center',
          icon: LifeBuoy,
          external: true,
        },
      ],
    },
  ],
}
