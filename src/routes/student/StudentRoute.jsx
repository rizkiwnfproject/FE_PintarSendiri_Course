import secureLocalStorage from "react-secure-storage";
import DashboardPage from "../../pages/Dashboard/DashboardPage";
import CoursePreview from "../../pages/Manager/Course/Preview/CoursePreview";
import StudentHomePage from "../../pages/Student/Overview/StudentHomePage";
import { STORAGE_KEY, STUDENT_SESSION } from "../../utils/const";
import { redirect } from "react-router";
import SignInPage from "../../pages/SignIn/SignInPage";
import StudentLayouts from "../../layouts/Student/StudentLayouts";
import { getCoursesStudents } from "../../services/studentService";
import { getCoursesDetail } from "../../services/courseService";

const StudentRoute = {
  path: "/student",
  element: <StudentLayouts />,
  children: [
    {
      path: "sign-in",
      loader: async () => {
        const session = secureLocalStorage.getItem(STORAGE_KEY);
        if (session && session.role == "student") {
          throw redirect("/student");
        }
        return true;
      },
      element: <SignInPage type="student" />,
    },
    {
      path: "",
      id: STUDENT_SESSION,
      loader: async () => {
        const session = secureLocalStorage.getItem(STORAGE_KEY);
        if (!session || session.role !== "student") {
          throw redirect("/student/sign-in");
        }
        return session;
      },
      element: <DashboardPage isAdmin={false} />,
      children: [
        {
          path: "",
          loader: async () => {
            const courses = await getCoursesStudents();
            return courses?.data;
          },
          element: <StudentHomePage />,
        },
        {
          path: "detail-course/:id",
          loader: async ({ params }) => {
            const course = await getCoursesDetail(params.id, true);
            return course.data;
          },
          element: <CoursePreview isAdmin={false}/>,
        },
      ],
    },
  ],
};

export default StudentRoute;
