import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import MyChannel from "./pages/MyChannel.jsx";
import Register from "./pages/Register.jsx";
import OtherChannel from "./pages/OtherChannel.jsx";
import Video from "./pages/Video.jsx";
import UpdateVideo from "./pages/UpdateVideo.jsx";
import './assets/icons/bootstrap-icons.css';
import './assets/css/style.css';
import  './assets/bootstrap/css/bootstrap.min.css';
import Index from "./pages/Index.jsx";
import CreateVideo from "./pages/CreateVideo.jsx";
import {createContext, useState} from "react";
import ProtectedRoute from "./ProtectedRoute.jsx";

export const userContext = createContext()
export default  function App() {
    const [user, setUser] = useState(() => Boolean(localStorage.getItem("token")))

    return (
        <BrowserRouter>
            <userContext.Provider value={{ user, setUser }}>
           <Routes>

               <Route element={<ProtectedRoute />}>
                   <Route path="/my-channel" element={<MyChannel />} />
                   <Route path="/update-video/:uuid" element={<UpdateVideo />} />
                   <Route path="/create-video" element={<CreateVideo/>}/>
                   <Route path="/" element={<Index/>}/>
                   <Route path="/other-channel/:nickname" element={<OtherChannel />} />
                   <Route path="/video/:uuid" element={<Video />} />
               </Route>
               <Route path="/login" element={<Login />} />
               <Route path="/register" element={<Register />} />
           </Routes>
            </userContext.Provider>
        </BrowserRouter>
    )
}