import {useContext} from "react";
import {userContext} from "./App.jsx";
import {Navigate, Outlet} from "react-router-dom";

export default  function ProtectedRoute() {
    const {user} = useContext(userContext)
    console.log(user)
    if(!user) {
        return <Navigate to="/login" replace/>
    }

    return <Outlet/>;
}