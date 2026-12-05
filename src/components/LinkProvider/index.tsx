'use client';

import { FC, ReactNode } from 'react';
import { LinkContext, LinkNavigateContext, LinkComponent, LinkNavigate } from './LinkContext';

export interface LinkProviderProps {
    component: LinkComponent;
    navigate?: LinkNavigate;
    children: ReactNode;
}

export const LinkProvider: FC<LinkProviderProps> = ({ component, navigate, children }) => (
    <LinkContext.Provider value={component}>
        <LinkNavigateContext.Provider value={navigate}>{children}</LinkNavigateContext.Provider>
    </LinkContext.Provider>
);

export { useLinkContext, useLinkNavigate } from './useLinkContext';
export { LinkContext, LinkNavigateContext } from './LinkContext';
export type { LinkComponent, LinkNavigate } from './LinkContext';
