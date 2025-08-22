<script setup lang="ts">
    import EventBus from '@/types/event-bus'
</script>
<template>
    <div v-bind="$attrs" class="navbar h-14">
    <button class="navbar-toggle">
        <i class="bi-list"></i>
    </button>
    <a title="FadgramUi" href="/" class="navbar-brand">
        <img src="/vite.svg" style="width: 35px;">
    </a>
   <div class="nav">
        <button @click="EventBus.emit('add')" type="button" class="nav-link">
            <i class="icon bi-plus-lg"></i>
        </button>
        <button @click="EventBus.emit('reset')" type="button" class="nav-link">
            <i class="icon bi-arrow-repeat"></i>
        </button>
        <button type="button" class="nav-link dark-mode-toggle">
            <i class="icon bi-moon dark:bi-sun"></i>
        </button>
    </div>
</div>
</template>