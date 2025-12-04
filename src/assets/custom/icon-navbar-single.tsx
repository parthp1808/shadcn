import { type SVGProps } from 'react'

export function IconNavbarSingle(props: SVGProps<SVGSVGElement>) {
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
      <rect x='2' y='2' width='20' height='4' rx='1' />
      <rect x='2' y='8' width='20' height='14' rx='1' />
    </svg>
  )
}
