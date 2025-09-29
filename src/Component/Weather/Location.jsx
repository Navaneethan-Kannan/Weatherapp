import React from 'react';
import '../Style/weather.css';

export default function Location({ location, current, Todaydate, forecast}) {
    return (
        <div className='container my-4' style={{zIndex:1, position:"relative"}}>
            <div className='row' style={{ display: "flex", justifyContent: "space-evenly", gap: "100px"}}>
                {/* First Card */}
                <div className="card text-center p-4 rounded-0 weathercard" style={{ width: "22rem" }}>
                    <h6 className="text-white">Date: {Todaydate}</h6>
                    <div className="d-flex justify-content-center align-items-center mb-2">
                        <img
                            src={current.condition.icon}
                            alt="Weather icon"
                            style={{ height: "100px", width: "100px" }}
                        />
                    </div>
                    <p className="mb-1">{current.condition.text}</p>
                    <h2 className="display-5 mb-3">{current.temp_c}°C</h2>
                    <div className="card-body">
                        <h5 className="card-title fw-bold">{location.name}</h5>
                        <p className="card-text">{location.region +", "+ location.country}</p>
                    </div>
                </div>

                {/* Second Card */}
                <div className="card text-center p-4 rounded-0 weathercard" style={{ width: "22rem" }}>
                    <h6 className="text-white display-7">Date: {Todaydate}</h6>
                    <p className="mb-1">{location.name + ", " + location.region}</p>
                    {/* <h2 className="display-5 mb-3">{current.temp_c}°C</h2> */}
                    <div className="card-body">
                        <h5 className="card-title fw-bold">{current.condition.text}</h5>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Humidity:</p>
                            <p>{current.humidity}%</p>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Cloud:</p>
                            <p>{current.cloud}%</p>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Sunrise:</p>
                            <p>{forecast.forecastday[0].astro.sunrise}</p>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Sunset:</p>
                            <p>{forecast.forecastday[0].astro.sunset}</p>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Moonrise:</p>
                            <p>{forecast.forecastday[0].astro.moonrise}</p>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between" }}>
                            <p className="card-text text-start">Moonset:</p>
                            <p>{forecast.forecastday[0].astro.moonset}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
