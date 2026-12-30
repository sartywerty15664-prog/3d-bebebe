import type { ReactNode, SVGProps } from 'react'

type IconName =
  | 'arrow'
  | 'arrow-up-right'
  | 'check'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'search'
  | 'close'
  | 'grid'

const paths: Record<string, ReactNode> = {
  arrow: <path d="M4 12h14M13 6l6 6-6 6" />,
  'arrow-up-right': <path d="M7 17 17 7M8 7h9v9" />,
  check: <path d="m4 12 5 5L20 6" />,
  phone: <path d="M7 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 12l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 5 6a2 2 0 0 1 2-2Z" />,
  mail: (<> <rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /> </>),
  pin: (<> <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /> </>),
  clock: (<> <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /> </>),
  search: (<> <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /> </>),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  grid: (<> <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /> </>),
}

export function Icon({ name, size = 18, ...rest }: { name: string; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}