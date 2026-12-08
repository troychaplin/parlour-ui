export interface SlotProps {
    block: string;
    attrs?: Record<string, unknown>;
}

// Marks where a block that has no HTML source goes, such as core/post-content or
// core/template-part. The `slot` rule in rules.ts turns the marker into that block.
export const Slot = ({ block, attrs = {} }: SlotProps) => (
    <div data-wp-block={block} data-wp-attrs={JSON.stringify(attrs)} />
);
