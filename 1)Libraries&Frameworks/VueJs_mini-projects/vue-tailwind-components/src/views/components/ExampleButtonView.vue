<script setup>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
    <div class="p-10">
        <RouterLink
            to="/"
            class="text-primary-500 hover:underline"
        >
            ← Back
        </RouterLink>

        <h1 class="my-4 text-2xl font-bold">Example button</h1>

        <button
            class="rounded bg-primary-500 px-4 py-2 text-primary-500-fg hover:bg-primary-600"
            @click="count++"
        >
            Clicked {{ count }} times
        </button>
    </div>
</template>
