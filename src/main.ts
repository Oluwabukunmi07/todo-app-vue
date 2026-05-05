import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import "./style.css";

import TodoPages from "./pages/TodoPages.vue";
import TodoDetails from "./pages/TodoDetails.vue";
import NotFound from "./pages/NotFound.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: TodoPages },
    { path: "/todo/:id", component: TodoDetails },
    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
});

const app = createApp(App);
app.use(router);
app.mount("#app");
