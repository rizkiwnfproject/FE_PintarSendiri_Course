import ManagerRoute from "./manager/ManagerRoute";
import PublicRoute from "./public/PublicRoute";
import StudentRoute from "./student/StudentRoute";

const allRoutes = [
    PublicRoute,
    ManagerRoute,
    StudentRoute
];

export default allRoutes;