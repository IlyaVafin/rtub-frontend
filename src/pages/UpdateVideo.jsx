import Header from "../components/Header.jsx";
import {$fetch} from "../api/api.js";
import {useParams} from "react-router-dom";
import {useEffect, useRef, useState} from "react";

export default  function UpdateVideo() {
    const {uuid} = useParams()
    const ref = useRef()
    const [video, setVideo] = useState(null)
    const onSubmit = async (e) => {
            e.preventDefault();
            const res = await $fetch(`videos/${uuid}`, "PATCH", new FormData(ref.current))
            if(res.error) {
                for(const key in res.errors) {
                    const input = document.querySelector(`input[name="${key}"]`);
                    input.setCustomValidity(res.errors[key])
                    input.insertAdjacentHTML("afterend", `<span>${res.errors[key]}</span>`)
                }
            }
    }
    useEffect(() => {
        async function loadVideo() {
            const res = await $fetch(`videos/${uuid}`, "GET")
            if(!res.error) {
                setVideo(res)
            }
        }
        loadVideo()
    }, []);
    return (
        <>
          <Header  />
            {video && (
                <div id="edit-video-page" className="page">
                    <div className="container py-4">
                        <div className="row justify-content-center">
                            <div className="col-lg-8">
                                <div className="auth-form">
                                    <h2 className="fw-bold text-center mb-4">Редактировать видео</h2>

                                    <form ref={ref} onSubmit={onSubmit} id="edit-video-form">
                                        <div className="mb-3">
                                            <label className="form-label">Название видео</label>
                                            <input name={"name"} type="text" className="form-control"
                                                   defaultValue={video.name}/>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Описание</label>
                                            <textarea name={"description"} className="form-control" rows="4">{video.description}</textarea>
                                        </div>

                                        <div className="row mb-3">
                                            <div>
                                                <label className="form-label">Превью (изображение)</label>
                                                <input type="file" name={"preview"} className="form-control" accept="image/*"/>
                                            </div>
                                            <div>
                                                <label className="form-label">Видеофайл</label>
                                                <input name={"video"} type="file" className="form-control" accept="video/*"/>
                                            </div>
                                        </div>

                                        <div className="d-grid">
                                            <button type="submit" className="btn btn-primary">
                                                <i className="bi bi-check-circle me-2"></i> Сохранить
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </>
    )
}