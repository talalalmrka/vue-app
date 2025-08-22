<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { range, uniqid } from "@/helpers";
import { useBlocks } from "@/composables";
import type { Item } from "@/types";
import EventBus from "@/types/event-bus";
// import EventBus from '@/types/event-bus';
// const blocks = useBlocks()
// const initialBlocks = ref(blocks)

// const initialItems: Item[] = range(0,8).map(i => ({id: i, name: `Item ${i}`}))
const activeItem = ref<Item | undefined>(undefined)
const source: Item[] = [
    {
        id: uniqid("item-"),
        name: "Item 1",
        children: [
            {
                id: uniqid("item-"),
                name: "Sub 1 - 1"
            },
            {
                id: uniqid("item-"),
                name: "Sub 1 - 2"
            },
            {
                id: uniqid("item-"),
                name: "Sub 1 - 3"
            }
        ]
    },
    {
        id: uniqid("item-"),
        name: "Item 2",
        children: [
            {
                id: uniqid("item-"),
                name: "Sub 2 - 1"
            },
            {
                id: uniqid("item-"),
                name: "Sub 2 - 2",
                children: [
                    {
                        id: uniqid("item-"),
                        name: "Grand 1"
                    },
                    {
                        id: uniqid("item-"),
                        name: "Grand 2"
                    },
                    {
                        id: uniqid("item-"),
                        name: "Grand 2"
                    }
                ]
            },
            {
                id: uniqid("item-"),
                name: "Sub 2 - 3"
            }
        ]
    },
    {
        id: uniqid("item-"),
        name: "Item 3"
    },
    {
        id: uniqid("item-"),
        name: "Item 4"
    },
    {
        id: uniqid("item-"),
        name: "Item 5"
    },
    {
        id: uniqid("item-"),
        name: "Item 6"
    },
    {
        id: uniqid("item-"),
        name: "Item 7"
    },
    {
        id: uniqid("item-"),
        name: "Item 8"
    }
];
const initialItems: Item[] = source
const items = ref<Item[]>(initialItems);
const findRemove = (items: Item[], id: string | number): boolean => {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === id) {
            items.splice(i, 1);
            return true;
        }
        if (items[i].children && findRemove(items[i].children ?? [], id)) {
            return true;
        }
    }
    return false;
};
const remove = (item: Item) => {
    findRemove(items.value, item.id);
    if (activeItem.value && activeItem.value.id === item.id) {
        activeItem.value = undefined;
    }
};

const add = () => {
    const i = items.value.length + 1;
    items.value.push({
        id: uniqid('item'),
        name: `Item ${i}`,
    })
}
const reset = () => {
    items.value = source
}
onMounted(() => {
    // items.value = initialItems
    EventBus.on("edit", (item: Item) => {
        activeItem.value = item;
    })
    EventBus.on("remove", (item: Item) => {
        console.log('remove', item)
        remove(item);
    })
    EventBus.on("reset", reset)
    EventBus.on("add", add)
});

onUnmounted(() => {
    EventBus.off("edit");
    EventBus.off("remove");
    EventBus.off("reset");
});
</script>

<template>
    <Nav class="fixed top-0 inset-x-0 navbar-primary" />
    <main class="pt-14 bg-gray-100">
        <div class="container py-6">
            <inspector-draggable :items="items" :active-item="activeItem"/>
            <pre>{{source.length}}</pre>
            <pre>{{ items }}</pre>
        </div>
    </main>
</template>
