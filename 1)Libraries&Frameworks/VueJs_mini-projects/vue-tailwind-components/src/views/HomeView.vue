<script setup>
import { componentRoutes } from "@/router/routes.js";
</script>

<template>
    <div class="mx-auto max-w-3xl p-10">
        <h1 class="mb-2 text-3xl font-bold">Components</h1>
        <p class="mb-6 opacity-70">
            Small tutorial components, one route each. Add a view in <code>src/views/components/</code>.
        </p>

        <ul class="space-y-2">
            <li
                v-for="route in componentRoutes"
                :key="route.name"
            >
                <RouterLink
                    :to="route.path"
                    class="text-primary-500 hover:underline"
                >
                    {{ route.meta.title }}
                </RouterLink>
            </li>
            <li
                v-if="!componentRoutes.length"
                class="opacity-60"
            >
                No components yet.
            </li>
        </ul>
    </div>
</template>
