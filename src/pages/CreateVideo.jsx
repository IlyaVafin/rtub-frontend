import Header from "../components/Header.jsx";
import {$fetch} from "../api/api.js";
import {useRef} from "react";

export default  function CreateVideo() {
    const ref = useRef(null);
    async function onSubmit(e) {
        e.preventDefault();
        const res = await $fetch("videos", "POST", new FormData(ref.current));
        if(res.error) {
            for(const key in res.errors) {
                const input = document.querySelector(`input[name="${key}"]`)
                input.insertAdjacentHTML('afterend', `<span class="text-danger">${res.errors[key]}</span>`);
            }
        } else {
            const el = document.createElement("div");
            document.body.appendChild(el)
            el.innerHTML = "Ваше видео успешно создано, и отправлено на модерацию"
            el.classList.add("toast")
        }
    }
    return (
        <>

            <Header/>
            <div className="toast">dsadsa</div>
            <div id="upload-page" className="page">
                <div className="container py-4">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="auth-form">
                                <h2 className="fw-bold text-center mb-4">Загрузить видео</h2>

                                <form onSubmit={onSubmit} ref={ref} id="upload-form">
                                    <div className="mb-3">
                                        <label className="form-label">Название видео</label>
                                        <input name={"name"} type="text" className="form-control"
                                               placeholder="Введите название видео"/>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Описание</label>
                                        <textarea className="form-control" rows="4"
                                                  placeholder="Опишите содержание вашего видео"
                                                  ></textarea>
                                    </div>

                                    <div className="row mb-3">
                                        <div>
                                            <label className="form-label">Превью (изображение)</label>
                                            <input name={"preview"} type="file" className="form-control" accept="image/*"/>
                                        </div>
                                        <div>
                                            <label className="form-label">Видеофайл</label>
                                            <input name={"video"} type="file" className="form-control" accept="video/*"/>
                                        </div>
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary">
                                            <i className="bi bi-upload me-2"></i> Загрузить видео
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}