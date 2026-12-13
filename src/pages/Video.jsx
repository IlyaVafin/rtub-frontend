import {useEffect, useState} from "react";
import {$fetch} from "../api/api.js";
import {Link, useParams} from "react-router-dom";
import Header from "../components/Header.jsx";

export default  function Video() {
    const {uuid} = useParams();

    const [video, setVideo] = useState();

    useEffect(() => {
        async function loadVideo() {
            const res = await $fetch(`videos/${uuid}`, "GET");
            if(!res.error) {
                setVideo(res);
            }
        }
        loadVideo();
    }, [uuid])
    console.log(video)
    return (
        <>
          <Header/>

            <div id="video-page" className="page">
                <div className="container py-4">
                    {video ? (
                        <div className="row">
                            <div className="video-player-container">
                                <video className="video-player" poster="#" controls>
                                    <source src={video.video.video}
                                            type="video/mp4"/>
                                </video>
                            </div>

                            <div className="mb-4">
                                <h2 className="fw-bold mb-2">{video.video.name}</h2>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="text-muted">
                                        <span>{video.video.views} просмотров • Опубликовано {video.video.created_at}</span>
                                    </div>
                                </div>
                                <p>В этом видео мы рассмотрим создание Single Page Application с использованием Vue 3, Vue
                                    Router и Composition API.</p>
                            </div>

                            <div className="d-flex align-items-center mb-4 pb-3">
                                <div className="flex-grow-1">
                                    <h6 className="fw-bold mb-0">{video.video.author}</h6>
                                </div>
                                <Link to={`/other-channel/${video.video.author}`} className="btn btn-primary">Перейти на канал</Link>
                            </div>
                        </div>
                    ) : <p>Загрузка</p>}
                </div>
            </div>
        </>
    )
}