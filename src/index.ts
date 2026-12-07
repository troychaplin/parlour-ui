import './styles/main.scss';

// Template Parts
export { Article, type ArticleProps } from './components/Article';
export { Aside, type AsideProps } from './components/Aside';
export { Body, type BodyProps } from './components/Body';
export { Main, type MainProps } from './components/Main';
export {
    SiteHeader,
    type SiteHeaderProps,
    type SiteHeaderNavItem,
} from './components/SiteHeader/SiteHeader';
export { SiteFooter, type SiteFooterProps } from './components/SiteFooter/SiteFooter';
export { InfoBar, type InfoBarProps } from './components/InfoBar';

// Layout
export { Column, type ColumnProps, type ColumnContentProps } from './components/Column';
export {
    DocsLayout,
    DocsLayoutSidebar,
    DocsLayoutMain,
    DocsLayoutBar,
    DocsLayoutContent,
    DocsLayoutFooter,
    DocsLayoutToc,
    DocsLayoutMenuButton,
    DocsLayoutTocDropdown,
    type DocsLayoutProps,
    type DocsLayoutSidebarProps,
    type DocsLayoutMainProps,
    type DocsLayoutBarProps,
    type DocsLayoutContentProps,
    type DocsLayoutFooterProps,
    type DocsLayoutTocProps,
    type DocsLayoutMenuButtonProps,
    type DocsLayoutTocDropdownProps,
} from './components/DocsLayout';
export { FlexGroup, type FlexGroupProps } from './components/FlexGroup/FlexGroup';
export { GridGroup, type GridGroupProps } from './components/GridGroup/GridGroup';
export { Container, type ContainerProps } from './components/Container/Container';

// Elements
export { Badge, type BadgeProps } from './components/Badge';
export { BrandIcon, type BrandIconProps } from './components/BrandIcon/BrandIcon';
export { brandIcons, type BrandIconName } from './components/BrandIcon/brandIcons';
export { Button, type ButtonProps } from './components/Button/Button';
export { ButtonGroup, type ButtonGroupProps } from './components/ButtonGroup';
export { Dropdown, type DropdownProps } from './components/Dropdown';
export { Icon, type IconProps, icons, type IconName } from './components/Icon';
export { IconList, type IconListProps, type IconListItem } from './components/IconList';
export { IconButton, type IconButtonProps } from './components/IconButton';

// Cards
export { Card, type CardProps } from './components/Card/Card';
export { CardLink, type CardLinkProps } from './components/Card/CardLink';
export { ProjectCard, type ProjectCardProps } from './components/ProjectCard/ProjectCard';

// Content
export {
    ContentList,
    ContentListItem,
    ContentListIndex,
    ContentListMeta,
    ContentListLabel,
    ContentListImage,
    ContentListBody,
    ContentListTitle,
    ContentListExcerpt,
    type ContentListProps,
    type ContentListItemProps,
    type ContentListIndexProps,
    type ContentListMetaProps,
    type ContentListLabelProps,
    type ContentListImageProps,
    type ContentListBodyProps,
    type ContentListTitleProps,
    type ContentListExcerptProps,
} from './components/ContentList';
export { CodeBlock, type CodeBlockProps } from './components/CodeBlock/CodeBlock';
export {
    Table,
    TableHead,
    TableBody,
    TableFoot,
    TableRow,
    TableHeader,
    TableCell,
    type TableProps,
    type TableHeadProps,
    type TableBodyProps,
    type TableFootProps,
    type TableRowProps,
    type TableHeaderProps,
    type TableCellProps,
} from './components/Table';
export { Figure, type FigureProps } from './components/Figure/Figure';
export { Quote, type QuoteProps } from './components/Quote/Quote';
export { PostMeta, type PostMetaProps } from './components/PostMeta/PostMeta';

// Headers
export { HeroHeader, type HeroHeaderProps } from './components/HeroHeader/HeroHeader';
export { SectionHeader, type SectionHeaderProps } from './components/SectionHeader/SectionHeader';

// Navigation
export { Breadcrumb, type BreadcrumbProps, type BreadcrumbItem } from './components/Breadcrumb';
export {
    DocsNav,
    type DocsNavProps,
    type DocsNavChapterProps,
    type DocsNavItemProps,
    type DocsNavVariant,
} from './components/DocsNav';
export { DocsSearch, type DocsSearchProps } from './components/DocsSearch';
export { DocsToc, type DocsTocProps, type DocsTocItem } from './components/DocsToc';
export { DocsTocDropdown, type DocsTocDropdownProps } from './components/DocsTocDropdown';
export { Pagination, type PaginationProps } from './components/Pagination/Pagination';
export { PrevNext, type PrevNextProps, type PrevNextLink } from './components/PrevNext';

// Utilities
export {
    LinkProvider,
    type LinkProviderProps,
    type LinkComponent,
    type LinkNavigate,
} from './components/LinkProvider/index';
export { SkipLink, type SkipLinkProps } from './components/SkipLink/SkipLink';
