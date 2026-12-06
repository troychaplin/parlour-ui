import { IconList, type IconListProps } from '../components/IconList/IconList';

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

// An IconList of profile links, one per network with a URL, in the order above. Renders nothing
// without any. Each link is named by its network for screen readers and marked rel="me".
export const SocialLinkList = ({
    urls,
    ...iconListProps
}: { urls: SocialLinkProps } & Omit<IconListProps, 'items'>) => (
    <IconList
        items={socialNetworks
            .filter((network) => urls[network])
            .map((network) => ({ icon: network, href: urls[network], rel: 'me' }))}
        {...iconListProps}
    />
);
