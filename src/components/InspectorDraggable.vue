<script setup lang="ts">
import type { 
    Item
} from '@/types'
const props = defineProps<{
    items: Item[];
    activeItem?: Item;
}>();
</script>
<template>
    <draggable
        class="divide-y"
        tag="div"
        :list="items"
        :group="{ name: 'items' }"
        item-key="id"
        handle=".handle"
        v-bind="$attrs"
    >
        <template #item="{ element }">
            <InspectorItem :item="element" :active-item="activeItem"/>
        </template>
    </draggable>
</template>
