import { Outlet } from "react-router"

export default function RootLayout() {
    return (
        <main className="max-w-9/10 w-full lg:max-w-5xl mx-auto mt-10 h-full">
            <Outlet />
        </main>
    )
}