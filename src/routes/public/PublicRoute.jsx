import PublicLayouts from "../../layouts/Public/PublicLayouts"
import SuccessCheckout from "../../pages/Midtrans/SuccessCheckout"

const PublicRoute = {
    path: "/",
    element: <PublicLayouts />,
    children: [
        {
            path: "/success-check-out",
            element: <SuccessCheckout />,
        }
    ]
}

export default PublicRoute