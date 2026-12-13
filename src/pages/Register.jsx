import {Link, useNavigate} from "react-router-dom";
import {useContext, useEffect, useRef} from "react";
import {$fetch} from "../api/api.js";
import {userContext} from "../App.jsx";
import Header from "../components/Header.jsx";
export default  function Register() {
    const navigate = useNavigate();
    const formRef = useRef();
    const user = useContext(userContext);
    console.log(user)
    useEffect(() => {
        if(user.user) {
            navigate("/my-channel")
        }
    }, []);

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await $fetch('registration', "POST", new FormData(formRef.current));
        if(res?.error) {
            for(const key in res.errors) {
                const input = document.querySelector(`input[name="${key}"]`);
                input.setCustomValidity(res.errors[key][0]);
                input.insertAdjacentHTML("afterend", `<span class="text-danger">${res.errors[key]}</span>`)
            }
        } else {
            navigate('/login');
        }
    }

    return (
        <>
            <Header/>
            <div id="register-page" className="page">
                <div className="auth-form">
                    <h2 className="fw-bold text-center mb-4">Регистрация</h2>

                    <form onSubmit={onSubmit} ref={formRef} id="register-form">
                        <div className="mb-3">
                            <label className="form-label">Никнейм</label>
                            <input name={"nickname"} type="text" className="form-control" placeholder="Ваш уникальный никнейм"/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Электронная почта</label>
                            <input type="email" name={"email"} className="form-control" placeholder="example@mail.com"/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Пароль</label>
                            <input type="password" name={"password"} className="form-control"/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Дата рождения</label>
                            <input type="date" className="form-control" name={"birthdate"}/>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Аватарка (опционально)</label>
                            <input type="file" className="form-control" accept="image/*" name={"avatar"}/>
                        </div>

                        <div className="d-grid mb-3">
                            <button type="submit" className="btn btn-primary">Зарегистрироваться</button>
                        </div>

                        <div className="text-center">
                            <p className="mb-0">Уже есть аккаунт? <a href="login.html"
                                                                     className="text-primary">Войти</a></p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}