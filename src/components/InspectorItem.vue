<script setup lang="ts">
import { ref, computed } from "vue";
import type { Item } from "@/types";
import EventBus from "@/types/event-bus";
const props = defineProps<{
    item: Item;
    activeItem?: Item;
}>();
const open = ref<boolean>(false);
const active = computed(
    () => props.activeItem && props.activeItem.id === props.item.id
);
const toggle = () => {
    open.value = !open.value;
};
</script>
<template>
    <div>
        <div
            class="flex-space-2 px-3 py-2"
            :class="{
                'bg-primary text-white': active,
                'bg-white hover:bg-primary-50 hover:text-primary': !active,
            }"
        >
            <button
                v-show="item.children"
                type="button"
                @click="toggle"
                class="flex items-center justify-center"
            >
                <i
                    class="icon bi-chevron-right transition-transform duration-200"
                    :class="{ 'rotate-90': open }"
                ></i>
            </button>
            <div
                class="flex-1 flex-space-2 cursor-pointer overflow-hidden"
                @click.stop="EventBus.emit('edit', item)"
            >
                <IconText
                    tag="button"
                    type="button"
                    icon="bi-book"
                    :label="item.name"
                    class="flex-1 overflow-hidden handle cursor-move"
                    label-class="text-nowrap truncate"
                />
                <fg-badge :label="item.id" class="text-nowrap truncate" />
            </div>
            <button
                type="button"
                @click.stop="EventBus.emit('remove', item)"
                class="flex items-center justify-center"
            >
                <fg-icon icon="bi-trash" />
            </button>
        </div>
        <inspector-draggable
            v-show="open"
            :items="item.children ?? []"
            class="ms-5"
            :active-item="activeItem"
        />
    </div>
</template>
