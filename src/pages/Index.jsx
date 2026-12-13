import {useEffect, useState} from "react";
import {$fetch} from "../api/api.js";
import {Link} from "react-router-dom";
import Header from "../components/Header.jsx";

export default  function Index() {
    const [videos, setVideos] = useState([])
    const [filter ,setFilter] = useState(JSON.parse(localStorage.getItem("filter")) || {
        query: "",
        max_views: "",
        min_views: "",
        sort: "desc"
    })
    const [page, setPage] = useState()
    const [lastPage, setLastPage] = useState()
    useEffect(() => {
        async function loadVideos() {
            const res = await $fetch('videos', "GET", {...filter, page})
            if(!res.error) {
                setVideos(res.videos)
                setLastPage(res.last_page)
                setPage(res.current_page)
            }
            console.log(res)
        }
        loadVideos()
        return () => localStorage.setItem("filter", JSON.stringify(filter))
    }, [page])

    function changeField(e) {
        const {name, value} = e.target
        setFilter({...filter, [name]: value})
    }

    const nextPage = () => {
        if(page >= lastPage) {
            return setPage(lastPage)
        }
        setPage(page + 1)
    }

    const prevPage = () => {
        if(page > 1) {
            return setPage(page - 1)
        }
    }

    function filterSubmit(e) {
        e.preventDefault()
        setPage(0)
    }


    return (
        <>
            <Header/>

            <div id="explore-page" className="page">
                <div className="container py-4">

                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-4 d-flex flex-column gap-4">
                            <div className="d-flex flex-column gap-2">
                                <label className="form-label fw-medium">Поиск</label>
                                <input value={filter.query} onChange={changeField} name={"query"} type="text" className="form-control search-input mw-40"
                                       placeholder="Minecraft гайд"/>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                <label className="form-label fw-medium">Фильтр по просмотрам</label>
                                <div className="d-flex gap-3">
                                    <div className="flex-grow-1">
                                        <input value={filter.min_views} onChange={changeField} name={"min_views"} type="number" className="form-control" placeholder="От" min="0"
                                               id="min-views"/>
                                    </div>

                                    <div className="flex-grow-1">
                                        <input value={filter.max_views} onChange={changeField} name={"max_views"} type="number" className="form-control" placeholder="До" min="0"
                                               id="max-views"/>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex flex-column gap-2">
                                <span className="fw-medium">Сортировка:</span>
                                <select value={filter.sort} onChange={changeField} className="form-select">
                                    <option selected>По умолчанию (новые сначала)</option>
                                    <option value="asc">По кол-ву просмотров (по возрастанию)</option>
                                    <option value="desc">По кол-ву просмотров (по убыванию)</option>
                                </select>
                            </div>

                            <button className="mx-auto btn btn-primary" type="button" onClick={filterSubmit}>
                                <i className="bi bi-funnel me-2"></i>
                                Применить
                            </button>
                        </div>
                    </div>


                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4 mb-5">

                        {videos.length > 0 && (
                            videos.map((video, index) => (
                                <div className="col" key={index}>
                                    <div className="video-card h-100">
                                        <div className="position-relative">
                                            <Link to={`video/${video.id}`}>
                                                <img src={video.preview} className="video-thumbnail"
                                                     alt="Превью видео"/>
                                            </Link>
                                        </div>
                                        <div className="video-info">
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <h6 className="video-title mb-1">{video.name}</h6>
                                                    <Link to={`/other-channel/${video.author}`} className="video-author">{video.author}</Link>
                                                    <div className="video-meta">
                                                        <span>{video.views} • {video.created_at}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <nav aria-label="Навигация по страницам" className="d-flex justify-content-center">
                        <ul className="pagination">
                            <li className={`${page == 1 ? 'disabled' : ''} page-item`}>
                                <button className="page-link" onClick={prevPage} aria-label="Предыдущая">
                                    <i className="bi bi-chevron-left"></i>
                                </button>
                            </li>
                            {...Array(lastPage).keys().map(i => (
                                <li className="page-item"><button onClick={() => setPage(i + 1)} className="page-link" href="#"  key={i}>{i + 1}</button></li>
                            ))}
                            <li className={`${page >= lastPage ? 'disabled' : ''} page-item`}>
                                <button onClick={nextPage} className="page-link" aria-label="Следующая">
                                    <i className="bi bi-chevron-right"></i>
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    )
}