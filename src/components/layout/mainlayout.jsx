import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { Navbar } from "./navbar";

export function MainLayout(){
    return(
        <div className="d-flex min-vh-100">
            <Sidebar/>
            <div className="d-flex flex-column flex-grow-1">
                <Navbar/>
                <main className="flex-grow-1 p-4">
                    <Outlet/>
                </main>
            </div>
        </div>
    );
}