import secureLocalStorage from "react-secure-storage";
import ManagerLayouts from "../../layouts/Manager/ManagerLayouts";
import DashboardPage from "../../pages/Dashboard/DashboardPage";
import CourseDetailPage from "../../pages/Manager/Course/CourseDetailPage";
import CoursePage from "../../pages/Manager/Course/CoursePage";
import CreateCourse from "../../pages/Manager/Course/Create/CreateCourse";
import CoursePreview from "../../pages/Manager/Course/Preview/CoursePreview";
import ContentCreate from "../../pages/Manager/CourseContent/Create/ContentCreate";
import ManagerHomePage from "../../pages/Manager/Home/ManagerHomePage";
import CreateStudent from "../../pages/Manager/Student/Create/CreateStudent";
import StudentPage from "../../pages/Manager/Student/StudentPage";
import SignInPage from "../../pages/SignIn/SignInPage";
import SignUpPage from "../../pages/SignUp/SignUpPage";
import { MANAGER_SESSION, STORAGE_KEY } from "../../utils/const";
import { redirect } from "react-router";
import {
  getCategories,
  getCourses,
  getCoursesContent,
  getCoursesDetail,
  getStudentCourse,
} from "../../services/courseService";
import { getStudents, getStudentsById } from "../../services/studentService";
import StudentCourseList from "../../pages/Manager/Student-Course/StudentCourseList";
import StudentForm from "../../pages/Manager/Student-Course/StudentForm";
import { getOverviews } from "../../services/overviewService";

const ManagerRoute = {
  path: "/manager",
  element: <ManagerLayouts />,
  children: [
    {
      path: "",
      element: <DashboardPage />,
      id: MANAGER_SESSION,
      loader: async () => {
        const session = secureLocalStorage.getItem(STORAGE_KEY);
        if (!session || session.role !== "manager") {
          throw redirect("/manager/sign-in");
        }
        return session;
      },
      children: [
        {
          path: "",
          loader: async () => {
            const overviews = await getOverviews();
            return overviews?.data
          },
          element: <ManagerHomePage />,
        },
        {
          path: "courses",
          loader: async () => {
            const data = await getCourses();
            return data;
          },
          element: <CoursePage />,
        },
        {
          path: "courses/:id",
          loader: async ({ params }) => {
            const course = await getCoursesDetail(params.id);
            return course.data;
          },
          element: <CourseDetailPage />,
        },
        {
          path: "courses/create",
          loader: async () => {
            const categories = await getCategories();
            return { categories, course: null };
          },
          element: <CreateCourse />,
        },
        {
          path: "courses/edit/:id",
          loader: async ({ params }) => {
            const categories = await getCategories();
            const course = await getCoursesDetail(params.id);
            console.log(course);

            return { categories, course: course.data };
          },
          element: <CreateCourse />,
        },
        {
          path: "courses/:id/create",
          element: <ContentCreate />,
        },
        {
          path: "courses/:id/edit/:contentId",
          loader: async ({ params }) => {
            const courseContent = await getCoursesContent(params.contentId);
            return courseContent.data;
          },
          element: <ContentCreate />,
        },
        {
          path: "courses/:id/preview",
          loader: async ({ params }) => {
            const course = await getCoursesDetail(params.id, true);
            // console.log(course.data);
            return course.data;
          },
          element: <CoursePreview />,
        },
        {
          path: "student",
          loader: async () => {
            const students = await getStudents();
            return students?.data;
          },
          element: <StudentPage />,
        },
        {
          path: "student/create",
          element: <CreateStudent />,
        },
        {
          path: "student/edit/:id",
          loader: async ({ params }) => {
            const students = await getStudentsById(params.id);
            return students?.data;
          },
          element: <CreateStudent />,
        },
        {
          path: "courses/students/:id",
          loader: async ({ params }) => {
            const course = await getStudentCourse(params.id);
            return course?.data;
          },
          element: <StudentCourseList />,
        },
        {
          path: "courses/students/:id/add",
          loader: async () => {
            const students = await getStudents();
            return students?.data;
          },
          element: <StudentForm />,
        },
      ],
    },
    {
      path: "sign-in",
      loader: async () => {
        const session = secureLocalStorage.getItem(STORAGE_KEY);
        if (session && session.role == "manager") {
          throw redirect("/manager");
        }
        return true;
      },
      element: <SignInPage />,
    },
    {
      path: "sign-up",
      loader: async () => {
        const session = secureLocalStorage.getItem(STORAGE_KEY);
        if (session && session.role == "manager") {
          throw redirect("/manager");
        }
        return true;
      },
      element: <SignUpPage />,
    },
  ],
};

export default ManagerRoute;
