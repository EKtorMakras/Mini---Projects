import HomeView from "@/views/HomeView.vue";

// Every file in `src/views/components/` becomes a route automatically:
// `AccordionView.vue` → `/components/accordion`. Just drop a new view in the folder.
const componentModules = import.meta.glob("@/views/components/*View.vue");

export const componentRoutes = Object.entries(componentModules).map(([filePath, component]) => {
    const fileName = filePath.split("/").pop().replace("View.vue", "");
    const slug = fileName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

    return {
        path: `/components/${slug}`,
        name: `component-${slug}`,
        component,
        meta: { title: fileName.replace(/([a-z0-9])([A-Z])/g, "$1 $2") },
    };
});

export default [
    {
        path: "/",
        name: "home",
        component: HomeView,
        meta: { title: "Home" },
    },
    ...componentRoutes,
    {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        component: () => import("@/views/NotFoundView.vue"),
        meta: { title: "404 Not Found" },
    },
];
