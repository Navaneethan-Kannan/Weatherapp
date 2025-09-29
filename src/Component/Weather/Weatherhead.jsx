import { useState, useEffect } from 'react'
import viteLogo from '/vite.svg'
import axios from 'axios'
import '../Style/weather.css'
import img from '../../assets/cloud.jpg'
import Location from './Location'
import Navbar from '../Home/Navbar'
import { useNavigate } from 'react-router-dom'

function Weather() {
  const [city, setCity] = useState()
  const [userdate, setUserdata] = useState([])
  const [locationWeather, setLocaton] = useState()
  const [currentWeather, setCurrent] = useState()
  const [currentforecast, setforecast] = useState()
  const [todaydate, setDate] = useState()

  const Navaigate = useNavigate()


  useEffect(() => {
    if (city && city.length > 2) {
      fetchWeather()
    }
  }, [city])


  const API = "https://api.weatherapi.com/v1/search.json?key=83c0b17cb2774eac95723527231501&q="



  const whatherapi = (val) => `https://api.weatherapi.com/v1/forecast.json?key=83c0b17cb2774eac95723527231501&q=${val}&days=7&aqi=no&alerts=no`

  async function fetchWeather() {
    const response = await axios.get(API + city)
    const result = response.data
    setUserdata(result)
  }

  function setvalue(val) {

    //console.log(val)
    setUserdata([])
    ApiData(val.name)
    TimeandDate()
    setCity('')

  }

  const ApiData = async (val) => {

    const response = await axios.get(whatherapi(val))

    const result = response.data;
    //console.log(result)
    setLocaton(result.location)
    setCurrent(result.current)
    setforecast(result.forecast)
    console.log((result))


  }


  const week = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  async function TimeandDate() {

    try {
      const Today = await new Date()

      const xxx = week[Today.getMonth()] + " " + Today.getDate() + " " + Today.getFullYear()

      console.log(xxx)
      setDate(xxx)

    } catch (e) {
      console.log(e)

    }
  }


  return (
    <>
    {/* <Navbar /> */}
    <div className='weatherbackground'>
      <div className='container pb-0 pt-4 rounded mt-3 weather-container' style={{ backgroundImage: `url(${img})` }}>

        <h3 className='text-center text-white'>Find the Weather</h3>
        <input type="text" className='form-control mt-3 ' onChange={(val) =>{ setCity(val.target.value)}} value={city} placeholder="Find your location" style={{ width: "400px", marginLeft: "3%" }} />
        <div style={{ width: "200px", opacity: "0.9", color: "white", cursor: "pointer", zIndex: 10, position: "absolute", left: "38%", top:"19%" }} className='suggestion'>
          {city && userdate.map((val, key) => {
             return <p className='suggestionpara' onClick={() => setvalue(val) } key={key}>{val.name}</p>
          })}
        </div>
        {locationWeather && <Location location={locationWeather} current={currentWeather} forecast={currentforecast} Todaydate={todaydate} />}
      </div>
          <div className='home' onClick={()=> Navaigate("/")}>
          <h6>Back to Home</h6>
          </div>

    </div>
    </>
  )
}

export default Weather
