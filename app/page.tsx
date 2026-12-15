'use client';

import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { RefreshCw } from 'lucide-react';

interface WeatherData {
  weather_data: string;
  avg_temp: number;
  max_temp: number;
  min_temp: number;
  avg_humidity: number;
  total_rain: number;
}

interface HourlyData {
  hour_of_day: number;
  avg_temp: number;
  avg_humidity: number;
  avg_wind_speed: number;
  total_records: number;
}

interface RainfallData {
  weather_date: string;
  daily_rain: number;
  avg_humidity: number;
  rain_category: string;
}

interface AlertData {
  time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  precipitation: number;
  wind_speed_10m: number;
  alert_type: string;
}

interface WeeklyData {
  week_start: string;
  avg_temp: number;
  max_temp: number;
  min_temp: number;
  total_rain: number;
  avg_humidity: number;
}

interface RawWeatherData {
  weather_data: string;
  avg_temp: string | number;
  max_temp: string | number;
  min_temp: string | number;
  avg_humidity: string | number;
  total_rain: string | number;
}

interface RawHourlyData {
  hour_of_day: number;
  avg_temp: string | number;
  avg_humidity: string | number;
  avg_wind_speed: string | number;
  total_records: number;
}

interface RawRainfallData {
  weather_date: string;
  daily_rain: string | number;
  avg_humidity: string | number;
  rain_category: string;
}

interface RawAlertData {
  time: string;
  temperature_2m: string | number;
  relative_humidity_2m: string | number;
  precipitation: string | number;
  wind_speed_10m: string | number;
  alert_type: string;
}

interface RawWeeklyData {
  week_start: string;
  avg_temp: string | number;
  max_temp: string | number;
  min_temp: string | number;
  total_rain: string | number;
  avg_humidity: string | number;
}

export default function Dashboard() {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [hourlyData, setHourlyData] = useState<HourlyData[]>([]);
  const [rainfallData, setRainfallData] = useState<RainfallData[]>([]);
  const [alertData, setAlertData] = useState<AlertData[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<string>('');
  const hasMounted = useRef(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [weather, hourly, rainfall, alerts, weekly] = await Promise.all([
        fetch('/api/weather').then(res => res.json()),
        fetch('/api/hourly').then(res => res.json()),
        fetch('/api/rainfall').then(res => res.json()),
        fetch('/api/alerts').then(res => res.json()),
        fetch('/api/weekly').then(res => res.json()),
      ]);

      setWeatherData(weather.map((item: RawWeatherData) => ({
        ...item,
        avg_temp: Number(item.avg_temp),
        max_temp: Number(item.max_temp),
        min_temp: Number(item.min_temp),
        avg_humidity: Number(item.avg_humidity),
        total_rain: Number(item.total_rain),
      })));

      setHourlyData(hourly.map((item: RawHourlyData) => ({
        ...item,
        avg_temp: Number(item.avg_temp),
        avg_humidity: Number(item.avg_humidity),
        avg_wind_speed: Number(item.avg_wind_speed),
      })));

      setRainfallData(rainfall.map((item: RawRainfallData) => ({
        ...item,
        daily_rain: Number(item.daily_rain),
        avg_humidity: Number(item.avg_humidity),
      })));

      setAlertData(alerts.map((item: RawAlertData) => ({
        ...item,
        temperature_2m: Number(item.temperature_2m),
        relative_humidity_2m: Number(item.relative_humidity_2m),
        precipitation: Number(item.precipitation),
        wind_speed_10m: Number(item.wind_speed_10m),
      })));

      setWeeklyData(weekly.map((item: RawWeeklyData) => ({
        ...item,
        avg_temp: Number(item.avg_temp),
        max_temp: Number(item.max_temp),
        min_temp: Number(item.min_temp),
        total_rain: Number(item.total_rain),
        avg_humidity: Number(item.avg_humidity),
      })));

      setLastRefresh(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      fetchData();
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(fetchData, 60000); // Refresh every minute
    }
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const latestData = weatherData.length > 0 ? weatherData[weatherData.length - 1] : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-black">
        <p className="text-zinc-600 dark:text-zinc-400">Loading weather data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <div className="container mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-zinc-950 dark:text-zinc-50">Weather Analytics Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">
              Last updated: {lastRefresh}
            </span>
            <Button
              onClick={() => fetchData()}
              variant="outline"
              size="sm"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              onClick={() => setAutoRefresh(!autoRefresh)}
              variant={autoRefresh ? "default" : "outline"}
              size="sm"
            >
              Auto-Refresh: {autoRefresh ? 'ON' : 'OFF'}
            </Button>
          </div>
        </div>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Average Temperature</CardTitle>
              <CardDescription>Latest reading</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {latestData ? latestData.avg_temp.toFixed(1) : 0}°C
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Average Humidity</CardTitle>
              <CardDescription>Latest reading</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-green-600">
                {latestData ? latestData.avg_humidity.toFixed(1) : 0}%
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Total Rainfall</CardTitle>
              <CardDescription>Latest reading</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-purple-600">
                {latestData ? latestData.total_rain.toFixed(1) : 0}mm
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Temperature Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Temperature Trends</CardTitle>
            <CardDescription>Daily temperature variations</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weatherData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="weather_data" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="avg_temp" stroke="#3b82f6" name="Avg Temp" />
                <Line type="monotone" dataKey="max_temp" stroke="#22c55e" name="Max Temp" />
                <Line type="monotone" dataKey="min_temp" stroke="#f59e0b" name="Min Temp" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hourly Patterns */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Hourly Temperature Patterns</CardTitle>
            <CardDescription>Average temperature by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour_of_day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="avg_temp" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Avg Temp" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Rainfall Categories */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Rainfall Analysis</CardTitle>
            <CardDescription>Daily rainfall with categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rainfallData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="weather_date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="daily_rain" fill="#8b5cf6" name="Rainfall (mm)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Trends */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Weekly Trends</CardTitle>
            <CardDescription>Weekly weather aggregations</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week_start" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="avg_temp" stroke="#3b82f6" name="Avg Temp" />
                <Line type="monotone" dataKey="total_rain" stroke="#8b5cf6" name="Total Rain" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Temperature Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Temperature Alerts</CardTitle>
            <CardDescription>High/Low temperature warnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Time</th>
                    <th className="text-left p-2">Temperature</th>
                    <th className="text-left p-2">Humidity</th>
                    <th className="text-left p-2">Alert Type</th>
                  </tr>
                </thead>
                <tbody>
                  {alertData.length > 0 ? (
                    alertData.map((alert, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2">{new Date(alert.time).toLocaleString()}</td>
                        <td className="p-2">{alert.temperature_2m.toFixed(1)}°C</td>
                        <td className="p-2">{alert.relative_humidity_2m.toFixed(1)}%</td>
                        <td className="p-2">
                          <span className={`px-2 py-1 rounded text-sm ${
                            alert.alert_type === 'High Temp Alert' ? 'bg-red-100 text-red-800' :
                            alert.alert_type === 'Low Temp Alert' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {alert.alert_type}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-4 text-center text-zinc-500">
                        No temperature alerts in the selected period
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
