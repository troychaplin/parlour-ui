'use client';

import { createContext, useContext } from 'react';

// Carries DocsNav's `variant` down to its items. Not exported from the package: DocsNav renders the
// provider, so the chapters between it and the items can stay server components.

export type DocsNavVariant = 'progress' | 'simple';

const DocsNavContext = createContext<DocsNavVariant>('progress');

export const DocsNavVariantProvider = ({
    variant,
    children,
}: {
    variant: DocsNavVariant;
    children: React.ReactNode;
}) => <DocsNavContext.Provider value={variant}>{children}</DocsNavContext.Provider>;

export const useDocsNavVariant = () => useContext(DocsNavContext);
