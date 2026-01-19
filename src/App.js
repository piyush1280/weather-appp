import React,{useState} from 'react';
import './App.css';

function App( className="app") {
const[city, setCity]=useState('');
const[weather, setWeather]=useState(null);
const[loading,setLoading]=useState(false);
const[error,setError]=useState('');

const API_KEY="b9c20ec79c1f35e1d3edcdfcee038d42";
const fetchweather =async(e)=>{
  e.preventDefault();
  if (!city)return;
  setLoading(true);
  setError('');
  setWeather(null);
  try{
    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`

    );
    if(!response.ok)
    {
      throw new Error('city not found');

    }
    const data= await response.json();
    setWeather(data);

  } catch(err){
    setError(err.message);

  }finally{
    setLoading(false);
  }

 
}





return(
  <div className='weather-app'>
    <div className='search-container'>
      <h1>PIyush Weather Application API Intigration</h1>
      <form onSubmit={fetchweather}>
        <input
        type='text'
        placeholder='Enter city...'
        value={city}
        onChange={(e)=>setCity(e.target.value)}/>
        <button type='submit'>search</button>

      </form>
    </div>
    {loading &&<p className='status'> searching skies..</p>}
    {loading &&<p className='status-error'>{error} </p>}
    {
      weather &&(
        <div  className='weather-card'>
          <h2>{weather.name},{weather.sys.country}</h2>
          <div className='temp-main'>
            <spam className='temp'>{Math.round(weather.main.temp)}C</spam>
          </div>
          <p className='desc'>{weather.weather[0].description}</p>
          <div className='details'>
            <p>Humidity:{weather.main.humidity}%</p>
            <p>Wind:{ weather.wind.speed}m/s</p>
          </div>

        </div>
      )
    }
  </div>
)





 
}

export default App;
