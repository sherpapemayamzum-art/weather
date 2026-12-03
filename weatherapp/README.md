# Weather

A React and Vite weather dashboard for checking current conditions in selected
locations in Nepal. It includes metric/imperial temperature units and light/dark
themes.

## Weather API

The app uses the [OpenWeather Current Weather API](https://openweathermap.org/current)
to retrieve current conditions by location name. It uses Axios for HTTP requests
and sends the selected unit system (`metric` or `imperial`) to the API. This is
current weather data, not a forecast.

An OpenWeather API key is required. Create one in your OpenWeather account, then
add it to a `.env.local` file in the project root:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Vite exposes variables prefixed with `VITE_` to browser code, so this key is
visible to users of the website. Do not use a privileged or otherwise sensitive
secret here. Restrict the key and monitor its usage in OpenWeather. The key that
was previously embedded in the source should be replaced with your own key.

## Local setup

You need Node.js and npm installed. From the project directory, run:

```sh
npm install
```

Create `.env.local` as shown above, then start the development server:

```sh
npm run dev
```

To check the project or create a production build:

```sh
npm run lint
npm run build
```

Vite reads `.env.local` when it starts. Restart the development server after
changing that file.
