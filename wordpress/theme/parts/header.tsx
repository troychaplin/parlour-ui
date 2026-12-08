import { SiteHeader } from '../../../src/components/SiteHeader';

export default function Header() {
    return (
        <SiteHeader
            siteTitle="Parlour"
            navItems={[
                { href: '/', label: 'Home' },
                { href: '/about/', label: 'About' },
                { href: '/blog/', label: 'Blog' },
            ]}
        />
    );
}
