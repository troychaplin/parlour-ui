export type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

// The first and last pages always show, with the current page and one either side between them.
// Near either end the run grows to five pages, so the list keeps the same length as you page through.
export const getPageItems = (current: number, total: number): PageItem[] => {
    if (total <= 7) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    if (current <= 4) {
        return [1, 2, 3, 4, 5, 'ellipsis-end', total];
    }

    if (current >= total - 3) {
        return [1, 'ellipsis-start', total - 4, total - 3, total - 2, total - 1, total];
    }

    return [1, 'ellipsis-start', current - 1, current, current + 1, 'ellipsis-end', total];
};
