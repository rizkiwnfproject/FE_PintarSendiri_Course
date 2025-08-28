import { Link, Outlet, useLoaderData, useMatch } from "react-router"
import Sidebar from "../../components/Sidebar"
import Header from "../../components/Header"
import Course from "../Manager/Home/Course"
import Students from "../Manager/Home/Students"

const DashboardPage = ({
    isAdmin = true
}) => {
    const session = useLoaderData()
    console.log(session);
    

    const isManagerPreview = useMatch('/manager/courses/:id/preview')
    const isStudentPreview = useMatch('/student/detail-course/:id')
    // console.log('isManagerpreview : ', isManagerPreview)
    return (
        <>
            {(isManagerPreview !== null || isStudentPreview !== null) ? (
                <Outlet />
            ) : (
                <div className="flex min-h-screen">
                    <Sidebar isAdmin={isAdmin} />
                    <main className="flex flex-col flex-1 gap-[30px] p-[30px] ml-[290px]">
                        <Header type={session?.role} />
                        <Outlet />
                    </main>
                </div>
            )}
        </>
    )
}

export default DashboardPage