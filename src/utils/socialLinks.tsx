'use client';

import { BrandIcon } from '../components/BrandIcon/BrandIcon';
import { brandIcons } from '../components/BrandIcon/brandIcons';
import { useLinkContext } from '../components/LinkProvider/useLinkContext';

// The profile links SiteHeader and SiteFooter can show as icons, rendered in this order
export const socialNetworks = [
    'github',
    'wordpress',
    'npm',
    'x',
    'bluesky',
    'linkedin',
    'facebook',
    'instagram',
    'youtube',
    'tiktok',
] as const;

export type SocialNetwork = (typeof socialNetworks)[number];

// One optional profile URL per network, as props
export type SocialLinkProps = Partial<Record<SocialNetwork, string>>;

// Picks the network props out of a component's props, so the rest can be spread on its element
const isNetwork = (key: string): key is SocialNetwork =>
    (socialNetworks as readonly string[]).includes(key);

export const splitSocialLinks = <T extends SocialLinkProps>(props: T) => {
    const entries = Object.entries(props);
    const urls = Object.fromEntries(entries.filter(([key]) => isNetwork(key))) as SocialLinkProps;
    const rest = Object.fromEntries(entries.filter(([key]) => !isNetwork(key)));

    return { urls, rest: rest as Omit<T, SocialNetwork> };
};

// A list of icon links, one per network with a URL, in the order above. Renders nothing without
// any. Each link is named by its network for screen readers and marked rel="me".
export const SocialLinkList = ({
    urls,
    className,
    linkClassName,
}: {
    urls: SocialLinkProps;
    className: string;
    linkClassName: string;
}) => {
    const LinkComponent = useLinkContext();
    const networks = socialNetworks.filter((network) => urls[network]);

    if (networks.length === 0) {
        return null;
    }

    return (
        <ul className={className}>
            {networks.map((network) => (
                <li key={network}>
                    <LinkComponent
                        className={linkClassName}
                        href={urls[network]}
                        rel="me"
                        aria-label={brandIcons[network].title}
                    >
                        <BrandIcon name={network} />
                    </LinkComponent>
                </li>
            ))}
        </ul>
    );
};
