import type { BlockType } from "@/types";
import { computed } from "vue";
export const useAttributes = (block: BlockType) => {
    return computed({
        get() {
            return block.attributes ?? {};
        },
        set(val) {
            block.attributes = val;
        },
    });
};