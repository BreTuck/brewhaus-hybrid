import { createMemoryHistory, createRouter } from "vue-router";

import MainLayout from "./layouts/MainLayout.vue";
import BreweryBrowserView from "./views/BreweryBrowserView.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "", name: "browse", component: BreweryBrowserView },
      {
        path: "/brewery/:id",
        name: "brewery-detail",
        component: () => import("@/views/BreweryDetailView.vue"),
        props: true,
      },
    ],
  },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
