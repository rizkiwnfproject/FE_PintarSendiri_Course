import { createBrowserRouter, RouterProvider } from "react-router"
import allRoutes from "./routes/route";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const router = createBrowserRouter(allRoutes);
const queryClient = new QueryClient()
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  )
}

export default App
