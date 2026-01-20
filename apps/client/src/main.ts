import { createApp } from "vue";
import { router } from "./app.routes";
import { createPinia } from "pinia";
import App from "./App.vue";
import "./assets/base.css";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";

createApp(App).use(router).use(createPinia()).mount("#app");
