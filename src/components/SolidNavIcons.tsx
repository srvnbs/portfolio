import { useId } from 'react';

/**
 * Solid versions of the BottomNav's Lucide icons, for the selected item (the others
 * stay as outlines). Lucide has no filled set, and filling its outlines loses the
 * inner details, so these redraw the same shapes, filled, with those details cut out
 * through a mask. Same 24px grid and same outer stroke as Lucide, so an icon keeps
 * its size when it switches between outline and solid.
 */
export type SolidIcon = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;

type Props = { className?: string; style?: React.CSSProperties };

function Svg({ className, style, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const HOUSE = 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z';

export function HouseSolid(props: Props) {
  const id = useId();
  return (
    <Svg {...props}>
      <mask id={id}>
        <rect width="24" height="24" fill="white" stroke="none" />
        {/* the door */}
        <rect x="9.75" y="12.75" width="4.5" height="10" rx="0.75" fill="black" stroke="none" />
      </mask>
      <path d={HOUSE} mask={`url(#${id})`} />
    </Svg>
  );
}

export function BriefcaseSolid(props: Props) {
  return (
    <Svg {...props}>
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="none" />
      <rect x="2" y="6" width="20" height="14" rx="2" />
    </Svg>
  );
}

export function FlaskSolid(props: Props) {
  return (
    <Svg {...props}>
      <path d="M10 2v6a2 2 0 0 1-.245.96l-5.51 10.08A2 2 0 0 0 6 22h12a2 2 0 0 0 1.755-2.96l-5.51-10.08A2 2 0 0 1 14 8V2z" />
      <path d="M8.5 2h7" fill="none" />
    </Svg>
  );
}

export function MailSolid(props: Props) {
  const id = useId();
  return (
    <Svg {...props}>
      <mask id={id}>
        <rect width="24" height="24" fill="white" stroke="none" />
        {/* the envelope's flap */}
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" fill="none" stroke="black" strokeWidth={1.5} />
      </mask>
      <rect x="2" y="4" width="20" height="16" rx="2" mask={`url(#${id})`} />
    </Svg>
  );
}

export function SparkleSolid(props: Props) {
  return (
    <Svg {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </Svg>
  );
}
