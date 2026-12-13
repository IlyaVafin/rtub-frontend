import {Link, useParams} from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import {$fetch} from "../api/api.js";
import Header from "../components/Header.jsx";

export default  function OtherChannel() {
    const {nickname} = useParams()
    const [channel, setChannel] = useState(null);
    const [page, setPage] = useState();
    const [lastPage, setLastPage] = useState();
    const [payUrl, setPayUrl] = useState("");
    const donateRef = useRef();
    useEffect(() => {
        async function loadChannel() {
            const res =await $fetch(`channels/${nickname}`, 'GET')
            if(!res.error) {
                setChannel(res)
               setPage(res.current_page)
                setLastPage(res.last_page)
            }
        }
        loadChannel()
    }, [page]);

    const onSubmit = async (e) => {
        e.preventDefault();
        const res = await $fetch(`channels/${nickname}`, "POST", new FormData(donateRef.current));
        if(res.error) {
            for(const key in res.errors) {
                const input  = document.querySelector(`input[name=${key}]`)
                input.insertAdjacentHTML("afterend", `<span>${res.errors[key]}</span>`)
            }
        } else {
            setPayUrl(res.pay_url);
        }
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
    console.log(channel)
    return (
        <>
           <Header/>

            <div id="channel-page" className="page">
                <div className="container py-4">
                    {channel?.profile && (
                        <div className="channel-header">
                            <div className="row align-items-center">
                                <div className="col-md-3 text-center text-md-start">
                                    <img src={channel.profile.avatar} className="channel-avatar mb-3 mb-md-0"
                                         alt="Аватар канала"/>
                                </div>
                                <div className="col-md-9">
                                    <h2 className="fw-bold mb-2">{channel.profile.nickname}</h2>
                                    <p className="text-muted mb-3">Канал о веб-разработке, фронтенд технологиях и создании
                                        современных
                                        приложений.</p>

                                    <div className="channel-stats">
                                        <div className="stat-item">
                                            <div className="stat-value">{channel.profile.count_videos}</div>
                                            <div className="stat-label">Видео</div>
                                        </div>
                                        <div className="stat-item">
                                            <div className="stat-value">{channel.profile.count_views}</div>
                                            <div className="stat-label">Просмотров</div>
                                        </div>
                                    </div>

                                    <button className="btn btn-primary mt-3" data-bs-toggle="modal"
                                            data-bs-target="#donateModal">
                                        <i className="bi bi-heart me-1"></i> Задонатить
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    <h4 className="fw-bold mb-3">Видео канала</h4>

                    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
                        {channel?.videos.length > 0 ? (
                            channel.videos.map(v => (
                                <div key={v.id} className="col">
                                    <div className="video-card">
                                        <Link to={`/videos/${v.id}`}>
                                            <img src={v.preview} className="video-thumbnail"
                                                 alt="Превью видео"/>
                                        </Link>
                                        <div className="video-info">
                                            <h6 className="video-title">{v.name}</h6>
                                            <div className="video-meta">
                                                <span>{v.views} просмотров • {v.created_at}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : <p>Загрузка...</p>}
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

            <div className="modal fade" id="donateModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold">Поддержать канал</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <p className="mb-3">Введите сумму для канала <strong>WebMasterPro</strong></p>

                            <form ref={donateRef} onSubmit={onSubmit} id="donate-form">
                                <div className="mb-3">
                                    <label className="form-label">Сумма (RUB)</label>
                                    <input type="number" name={"sum"} className="form-control" min="1" max="1000" step="0.01"
                                           placeholder="10.00"
                                           required/>
                                </div>

                                <div id="payment-link" className="alert alert-light d-none">
                                    <h6 className="fw-bold">Ссылка для оплаты:</h6>
                                    <a href="#" className="text-break">https://payment.example.com/pay/abc123xyz</a>
                                </div>

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary">Отправить</button>
                                </div>

                                <div style={{display: "none !important;"}}>
                                    Ссылка на оплату: <Link to={payUrl} target="_blank">link</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}