'use client';

import { createContext, ComponentType, ComponentProps } from 'react';

export type LinkComponent = ComponentType<ComponentProps<'a'>>;

// eslint-disable-next-line jsx-a11y/anchor-has-content -- children flows through {...props}
const DefaultLink: LinkComponent = (props) => <a {...props} />;

export const LinkContext = createContext<LinkComponent>(DefaultLink);

// Navigates without a page load, for links Parlour can't render itself, such as those inside an
// Article's HTML string. Kept apart from LinkContext so its value stays the link component.
export type LinkNavigate = (href: string) => void;

export const LinkNavigateContext = createContext<LinkNavigate | undefined>(undefined);
