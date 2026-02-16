import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sun, Cloud, CloudRain, Clock } from "lucide-react";

export default function DietLifeTracker() {
  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");
  const [entries, setEntries] = useState([]);
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState("Sunny");
  const [quote, setQuote] = useState("");
  const [verse, setVerse] = useState("");

  const quotes = [
    "Push yourself, because no one else will do it for you.",
    "Small steps daily lead to big results.",
    "Discipline beats motivation."
  ];

  const verses = [
    "Philippians 4:13 - I can do all things through Christ who strengthens me.",
    "Psalm 23:1 - The Lord is my shepherd, I lack nothing.",
    "Jeremiah 29:11 - For I know the plans I have for you."
  ];

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setVerse(verses[Math.floor(Math.random() * verses.length)]);
    return () => clearInterval(timer);
  }, []);

  const addEntry = () => {
    if (!food || !calories) return;
    setEntries([...entries, { food, calories }]);
    setFood("");
    setCalories("");
  };

  const totalCalories = entries.reduce((sum, item) => sum + Number(item.calories), 0);

  const renderWeatherIcon = () => {
    if (weather === "Sunny") return <Sun className="w-6 h-6" />;
    if (weather === "Cloudy") return <Cloud className="w-6 h-6" />;
    return <CloudRain className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-xl p-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-4 text-center"
      >
        Diet Life Tracker
      </motion.h1>

      <Card className="mb-4 bg-white/40 backdrop-blur-2xl rounded-2xl shadow-xl">
        <CardContent className="p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Clock />
            <span>{time.toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2">
            {renderWeatherIcon()}
            <span>{weather}</span>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-4 bg-white/40 backdrop-blur-2xl rounded-2xl shadow-xl">
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-2">Add Meal</h2>
          <div className="flex gap-2 mb-2">
            <Input
              placeholder="Food"
              value={food}
              onChange={(e) => setFood(e.target.value)}
            />
            <Input
              placeholder="Calories"
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
            />
          </div>
          <Button onClick={addEntry}>Add</Button>
        </CardContent>
      </Card>

      <Card className="mb-4 bg-white/40 backdrop-blur-2xl rounded-2xl shadow-xl">
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold mb-2">Today Meals</h2>
          {entries.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-1">
              <span>{item.food}</span>
              <span>{item.calories} kcal</span>
            </div>
          ))}
          <div className="mt-2 font-bold">Total: {totalCalories} kcal</div>
        </CardContent>
      </Card>

      <Card className="mb-4 bg-white/40 backdrop-blur-2xl rounded-2xl shadow-xl">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold">Daily Motivation</h2>
          <p className="mt-2">{quote}</p>
          <p className="mt-2 text-sm italic">{verse}</p>
        </CardContent>
      </Card>
    </div>
  );
}
