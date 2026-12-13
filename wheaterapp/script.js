//http://api.weatherapi.com/v1/current.json?key=6902b4c341bf4c4ab4591826262610&q=London&aqi

const serch= document.getElementById("weatherButton");

const input= document.getElementById("cityInput");

serch.addEventListener('click', async ()=>{
    const city= input.value ;
    
    if(city=="")
        return;

    const response= await fetch(`http://api.weatherapi.com/v1/current.json?key=6902b4c341bf4c4ab4591826262610&q=${city}&aqi`);
    const data = await response.json();

    const p= document.querySelector("p");
    p.textContent=`tempretur of city ${city}, is ${data.current.temp_c} and wheater is ${data.current.condition.text}`


})