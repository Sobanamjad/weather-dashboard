'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface WeatherData {
  weather_data: string;
  avg_temp: number;
  max_temp: number;
  min_temp: number;
  avg_humidity: number;
  total_rain: number;
}

interface RawWeatherData {
  weather_data: string;
  avg_temp: string | number;
  max_temp: string | number;
  min_temp: string | number;
  avg_humidity: string | number;
  total_rain: string | number;
}

export default function Dashboard() {
  const [data, setData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/weather')
      .then(res => res.json())
      .then(data => {
        // Convert string values to numbers
        const transformedData = data.map((item: RawWeatherData) => ({
          ...item,
          avg_temp: Number(item.avg_temp),
          max_temp: Number(item.max_temp),
          min_temp: Number(item.min_temp),
          avg_humidity: Number(item.avg_humidity),
          total_rain: Number(item.total_rain),
        }));
        setData(transformedData);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-black">
        <p className="text-zinc-600 dark:text-zinc-400">Loading weather data...</p>
      </div>
    );
  }

  const latestData = data.length > 0 ? data[data.length - 1] : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-8 text-zinc-950 dark:text-zinc-50">Weather Analytics Dashboard</h1>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Average Temperature</CardTitle>
              <CardDescription>Latest reading</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-blue-600">
                {latestData ? Number(latestData.avg_temp).toFixed(1) : 0}°C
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
                {latestData ? Number(latestData.avg_humidity).toFixed(1) : 0}%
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
                {latestData ? Number(latestData.total_rain).toFixed(1) : 0}mm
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
              <LineChart data={data}>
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

        {/* Rainfall Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Rainfall</CardTitle>
            <CardDescription>Precipitation over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="weather_data" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="total_rain" fill="#8b5cf6" name="Rainfall (mm)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
