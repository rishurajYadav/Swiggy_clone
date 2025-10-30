import { Outlet } from "react-router"
import RestHeader from "./RestHeader"

export default function SecondryHome(){
    return(
        <>
        <RestHeader></RestHeader>
        <Outlet></Outlet>
        </>
    )
}