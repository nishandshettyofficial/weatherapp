# Minimal Weather App

A fast, minimalist weather application built with React and OpenWeatherMap API, featuring an editorial interface and dark/light theme support.

## Features

- **Live Weather Data**: Real-time conditions, temperature, humidity, wind speed, pressure, and feels-like index.
- **Minimalist Aesthetic**: Clean typography, high contrast, and zero clutter.
- **Dual Theme Support**: Dark and light modes with seamless transition and persistent preference.
- **Secure Configuration**: API keys managed securely via environment variables.

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/nishandshettyofficial/weatherapp.git
cd weatherapp
npm install
```

### 2. Configure Environment

Create a `.env.local` file in the root directory:

```env
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key_here
```

### 3. Run Locally

```bash
npm start
```

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
```
