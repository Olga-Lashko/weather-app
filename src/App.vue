<script>
import axios from 'axios'

export default {
  data() {
    return {
      city: '',
      error: '',
      info: null,
    }
  },

  computed: {
    cityName() {
      return '«' + this.city + '»'
    },
  },

  methods: {
    getWeather() {
      if (this.city.trim().length < 2) {
        this.error = 'Enter more than one symbol'
        this.info = null
        return false
      }
      this.error = ''
      this.info = null

      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?q=${this.city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
        )
        .then((res) => {
          this.info = res.data
          this.error = ''
        })
        .catch((err) => {
          if (err.response && err.response.status === 404) {
            this.error = `City "${this.city}" not found. Please check the spelling.`
          } else {
            this.error = 'Something went wrong. Try again later.'
          }
          this.info = null
        })
    },
  },
}
</script>

<template>
  <div class="wrapper">
    <div id="container">
      <div id="header">
        <h1>Weather App</h1>
        <p>Chek out the weather in {{ city == '' ? 'your city' : cityName }}</p>
      </div>

      <div class="searchCity">
        <input type="text" placeholder="Enter City" v-model="city" />
        <button v-show="city != ''" @click="getWeather()">Get Forecast</button>
      </div>

      <p class="error">{{ error }}</p>

      <div class="info" v-if="info != null">
        <p class="tNum">{{ Math.round(info.main.temp) }} °C</p>
        <img
          :src="`https://openweathermap.org/img/wn/${info.weather[0].icon}@2x.png`"
          :alt="info.weather[0].description"
        />
        <p>Feels like: {{ Math.round(info.main.feels_like) }} °C</p>
        <p>Weather: {{ info.weather[0].description }}</p>
        <p>Wind: {{ Math.round(info.wind.speed) }} m/s</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  font-family: Verdana, Geneva, Tahoma, sans-serif;
}

.error {
  color: coral;
}

.wrapper {
  max-width: 900px;
  width: 90%;
  height: 500px;
  border-radius: 30px;
  background: #262b48;
  color: #fff;
  opacity: 0.9;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: calc((100vh - 500px) / 2) auto;
}

#container {
  padding: 50px 0 0 0;
  margin: 0 40px;
}

#header p,
h1 {
  padding-bottom: 20px;
  text-align: center;
  color: bisque;
  font-weight: 300;
}

.info p {
  padding: 10px;
  text-align: left;
}

.info img {
  width: 100px;
  height: 100px;
  float: right;
  background: #1c1f34;
  border-radius: 10px;
}

.tNum {
  font-size: 50px;
}

.searchCity {
  background-color: #1c1f34;
  border-radius: 5px;
  margin-bottom: 20px;
}

input {
  background: transparent;
  border: 0;
  color: #fcfcfc;
  font-size: 14px;
  padding: 5px 8px;
  border-radius: 5px;
  outline: none;
  font-size: 30px;
  width: 70%;
}

input:focus {
  background: #1c1f34;
  background: radial-gradient(circle, #464d84 0%, #1c1f34 76%);
  border-radius: 5px;
}

button {
  padding: 13px 15px;
  border-radius: 5px;
  border: none;
  background: bisque;
  font-size: 15px;
  cursor: pointer;
  transition: transform 500ms ease;
  float: right;
}

button:hover {
  background-color: coral;
  transform: rotateY(20deg);
}

@media (max-width: 675px) {
  input {
    max-width: 60%;
  }
}
@media (max-width: 532px) {
  .wrapper {
    min-height: auto;
  }
  .wrapper h1 {
    font-size: 1.3rem;
  }
  p {
    font-size: 0.9rem;
  }
  button {
    width: 100%;
    font-size: 1rem;
    margin: 20px 0;
  }

  input {
    min-width: 100%;
  }

  input:focus {
    background: #464d84;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .wrapper {
    min-height: auto;
  }
  .wrapper h1 {
    font-size: 1.3rem;
  }
  p {
    font-size: 0.9rem;
  }
  button {
    width: 100%;
    font-size: 0.9rem;
  }

  .info {
    align-items: center;
    margin: 0;
    padding: 0;
  }

  .info img {
    float: left;
    margin: 0;
  }

  input {
    width: 100%;
    margin: 0;
    padding: 0;
  }
  .searchCity {
    margin: 0;
    padding: 0;
  }
}
</style>
