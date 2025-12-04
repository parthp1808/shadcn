import { type SVGProps } from 'react'

export function IconNoSidebar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      {...props}
    >
      <rect x='2' y='2' width='20' height='20' rx='2' />
      <line x1='2' y1='8' x2='22' y2='8' />
    </svg>
  )
}
