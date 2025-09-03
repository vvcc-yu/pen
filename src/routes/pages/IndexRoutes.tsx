import Task from "../../pages/task";
import Watch from "../../pages/watch/index";

const IndexRoutes = [
  {
    path: "/task",
    component: <Task />,
  },
  {
    path: "/watch",
    component: <Watch />,
  },
  {
    path: "/",
    component: <Task />,
  },
];
export default IndexRoutes;
