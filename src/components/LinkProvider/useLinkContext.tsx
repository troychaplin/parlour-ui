'use client';

import { useContext } from 'react';
import { LinkContext, LinkNavigateContext } from './LinkContext';

export const useLinkContext = () => useContext(LinkContext);

export const useLinkNavigate = () => useContext(LinkNavigateContext);
