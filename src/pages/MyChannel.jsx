import { useEffect, useState} from "react";
import {Link, } from "react-router-dom";
import {$fetch} from "../api/api.js";
import Header from "../components/Header.jsx";

export default  function MyChannel() {
    const [videos, setVideos] = useState([]);
    const [donations, setDonations] = useState([]);
    const [top3, setTop3] = useState([]);
    const [profile, setProfile] = useState({});

    useEffect(() => {
       async function loadInfo() {
           const res = await $fetch('me')
           console.log(res)
           if(!res?.error) {
            setDonations(res.donations);
            setVideos(res.videos)
               setProfile(res.profile)
               const topDonations = res.donations.sort((a, b) => b.sum - a.sum).slice(0, 3)
               setTop3(topDonations);
           }
       }
       loadInfo()
    }, []);

    async function deleteVideo(id) {
        const res = await $fetch(`videos/${id}`, 'DELETE')
        if(!res.error) {
            setVideos(prev => prev.filter(v => v.id !== id))
        }
    }


    return (
        <>
           <Header/>

            <div id="my-channel-page" className="page">
                <div className="container py-4">
                    <div className="channel-header">
                        <div className="row align-items-center">
                            <div className="col-md-3 text-center text-md-start">
                                <img src={profile.avatar} className="channel-avatar mb-3 mb-md-0"
                                     alt="Мой аватар"/>
                            </div>
                            <div className="col-md-9">
                                <h2 className="fw-bold mb-2">{profile.nickname}</h2>
                                <p className="text-muted mb-3">Ваш канал</p>

                                <div className="channel-stats">
                                    <div className="stat-item">
                                        <div className="stat-value">{videos.length}</div>
                                        <div className="stat-label">Видео</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-value">{profile.count_views}</div>
                                        <div className="stat-label">Просмотров</div>
                                    </div>
                                    <div className="stat-item">
                                        <div className="stat-value">₽{profile.balance}</div>
                                        <div className="stat-label">Баланс</div>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <Link to={"/create-video"} className="btn btn-primary me-2">
                                        <i className="bi bi-upload me-1"></i> Загрузить видео
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-8">
                            <h4 className="fw-bold mb-3">Мои видео</h4>

                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                                {videos.length > 0 ? (
                                    videos.map(v => (
                                        <div key={v.id} className="col">
                                            <div className="video-card">
                                                <Link to={`/video/${v.id}`}>
                                                    <img src={v.preview} className="video-thumbnail"
                                                         alt="Превью видео"/>
                                                </Link>
                                                <div className="video-info">
                                                    <h6 className="video-title">{v.name}</h6>
                                                    <div className="video-meta mb-3">
                                                        <span>{v.views} просмотров • {v.created_at} </span>
                                                        <span>Статус • {v.status}</span>
                                                    </div>
                                                    <div className="d-flex justify-content-between">
                                                        {v.status == "approved" && (
                                                            <Link to={`/update-video/${v.id}`} className="btn btn-outline-primary btn-sm"
                                                            >
                                                                <i className="bi bi-pencil"></i>
                                                            </Link>
                                                        )}
                                                        <button onClick={() => deleteVideo(v.id)} className="btn btn-outline-danger btn-sm">
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : <p>Пока нет видео</p>}
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <h4 className="fw-bold mb-3">Топ донатеров</h4>

                            {top3.length > 0 ? (
                                top3.map((d, i) => (
                                    <div className="donator-card d-flex justify-content-between align-items-center">
                                        <div className="text-muted">{i + 1} место - {d.donater}</div>
                                        <div className="donator-amount">₽{d.sum}</div>
                                    </div>
                                ))
                            ) : <p>Топ донатеров нет :(</p>}


                            <h4 className="fw-bold mb-3">Все донаты</h4>
                            {donations.length > 0 ? (
                                donations.map((donation) => (
                                    <div className="donator-card d-flex justify-content-between align-items-center">
                                        <div className="text-muted">{donation.donater}</div>
                                        <div className="donator-amount">₽{donation.sum}</div>
                                    </div>
                                ))
                            ) : <p>Донатов нет :(</p>}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}