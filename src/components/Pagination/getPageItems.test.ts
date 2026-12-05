import { describe, expect, it } from 'vitest';
import { getPageItems } from './getPageItems';

describe('getPageItems', () => {
    it('lists every page when there are seven or fewer', () => {
        expect(getPageItems(1, 1)).toEqual([1]);
        expect(getPageItems(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    it('shows the first five pages near the start', () => {
        expect(getPageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 20]);
        expect(getPageItems(4, 20)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 20]);
    });

    it('shows the last five pages near the end', () => {
        expect(getPageItems(17, 20)).toEqual([1, 'ellipsis-start', 16, 17, 18, 19, 20]);
        expect(getPageItems(20, 20)).toEqual([1, 'ellipsis-start', 16, 17, 18, 19, 20]);
    });

    it('centres the current page with one either side in the middle', () => {
        expect(getPageItems(10, 20)).toEqual([1, 'ellipsis-start', 9, 10, 11, 'ellipsis-end', 20]);
    });

    it('always returns seven items once there are more than seven pages', () => {
        for (let page = 1; page <= 30; page += 1) {
            expect(getPageItems(page, 30)).toHaveLength(7);
        }
    });
});
