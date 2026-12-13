import {Link, useNavigate} from "react-router-dom";
import {useContext, useEffect, useState} from "react";
import {userContext} from "../App.jsx";
import {$fetch} from "../api/api.js";

export default  function Header() {
    const {user, setUser} = useContext(userContext)
    const navigate = useNavigate()
    const [profile, setProfile] = useState("")
    function logout() {
        localStorage.removeItem("token");
        setUser(false)
        navigate("/login")
    }
    useEffect(() => {
        if(!user){
            return;
        }
        async function getUser() {
            const res = await $fetch("me", "GET")
            if(!res.error) {
                setProfile(res.profile.nickname)
            }
        }
        getUser()
    }, [])
    return (
        <header>
            <nav className="navbar navbar-expand-lg fixed-top">
                <div className="container">
                    <div className="align-items-center w-100 d-flex justify-content-between gap-xxl-4" id="navbarNav">
                        <Link to="/" className="sidebar-brand">
                            <h2>R<span className="brand-accent">Tub</span></h2>
                        </Link>

                        {!user && (
                            <div className="d-flex align-items-center" id="auth-buttons">
                                <Link to="/login" className="btn btn-outline-primary me-2">
                                    Войти
                                </Link>
                                <Link to="/register" className="btn btn-primary">
                                    Регистрация
                                </Link>
                            </div>
                        )}

                        {user && (
                            <div className="d-flex align-items-center" id="user-menu" style={{display: "none !important"}}>
                                <div className="dropdown">
                                    <button className="btn btn-outline-primary dropdown-toggle" type="button"
                                            data-bs-toggle="dropdown">
                                        <i className="bi bi-person-circle me-1"></i> {profile}
                                    </button>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to="/my-channel">
                                            <i className="bi bi-person me-2"></i> Мой канал
                                        </Link></li>
                                        <li><Link className="dropdown-item" to="/create-video">
                                            <i className="bi bi-upload me-2"></i> Загрузить видео
                                        </Link></li>
                                        <li>
                                            <hr className="dropdown-divider"/>
                                        </li>
                                        <li><a onClick={logout} className="dropdown-item text-danger" href="">
                                            <i className="bi bi-box-arrow-right me-2"></i> Выйти
                                        </a></li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    )
}