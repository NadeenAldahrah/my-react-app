import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"

function WeatherAPI(){
const [weatherData , setWeatherData]=useState([])//تجيب بيانات الطقس كامله
const [city , setCity]=useState("");//ظظبيانات السيتي
const[selectedCity ,setSelectedCity]=useState(null);//came from api so bcs of that we use null
const [searchType , setSearchType]=useState("")//we use empty bcs user input not from api 
const [loading , setLoading]=useState(false)
const [searchLoading , setSearchLoading]=useState(false)
const [showDropDown , setShowDropDown]=useState(false)

useEffect(()=>{
    if(searchType.length<1){
        setCity([])//result empty
        setShowDropDown(false)//the list when you search i dont wanted show
        return;

    }
    setSearchLoading(true);
    const timer = setTimeout(()=>{
        fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${searchType}&count=5&language=en&format=json`)
        .then((response) => response.json())
        .then((data)=>{
            if(data.results){
                setCity(data.results);
                setShowDropDown(true);
            }else{
                setCity([]);
                setShowDropDown(false);
            }
            setLoading(false)
        })
        .catch((e)=>{
            console.error("error fetching" ,e);
            setCity([]);
            setSearchLoading(false);

        })
       
    },500);
    return () => clearTimeout(timer);
},[searchType]);  
const fetchWeather = (city) => {
    setLoading(true);
    setShowDropDown(false);

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)
        .then((response) => response.json())
        .then((data) => {
            setWeatherData({
                temperature: data.current_weather.temperature,
                windspeed: data.current_weather.windspeed,
                weathercode: data.current_weather.weathercode,
                time: data.current_weather.time,
            });
            setLoading(false);
        })
        .catch((e) => {
            console.error(e);
            setLoading(false);
        });
};


const handleCitySelect = (city) => {
    setSelectedCity(city);
    setSearchType(city.name);
    fetchWeather(city);
};
return <div></div>

}
export default WeatherAPI