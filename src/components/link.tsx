import { Link as RouterLink } from '@tanstack/react-router'
import { cn } from '@/lib/utils'

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string
    isReact?: boolean
    children: React.ReactNode
}

/**
 * A smart Link component that decides between a TanStack Router Link 
 * and a standard anchor tag based on the target page type.
 * 
 * In our current Django Hybrid (Island) setup, most navigations 
 * will use <a> tags to trigger a full page reload between bundles.
 */
export function Link({ href, isReact, children, className, ...props }: LinkProps) {
    // If we are in an island setup and the link is to another island or legacy page,
    // we MUST use a standard anchor tag to trigger a full reload.
    // We only use RouterLink if it's a sub-route within the SAME React island.

    // For now, even "React" pages are separate islands, so we use <a>.
    // This makes the transition to a full SPA later a one-line change here.

    const useStandardLink = !isReact || true // Forced true for now for Island architecture

    if (useStandardLink) {
        return (
            <a href={href} className={cn(className)} {...props}>
                {children}
            </a>
        )
    }

    // Future-proof: When we unify islands into an SPA, we swap to this:
    return (
        <RouterLink to={href} className={cn(className)} {...(props as any)}>
            {children}
        </RouterLink>
    )
}
