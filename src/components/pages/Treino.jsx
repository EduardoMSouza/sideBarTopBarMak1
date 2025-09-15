import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Dumbbell,
    Bike,
    Plus,
    Copy,
    Calendar,
    Target,
    BarChart2,
} from "lucide-react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function Treinos() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedWorkoutType, setSelectedWorkoutType] = useState("Strength");
    const [selectedGoal, setSelectedGoal] = useState("build");
    const [scheduledWorkouts, setScheduledWorkouts] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setShowSuggestions(e.target.value.toLowerCase().includes("run"));
    };

    const handleWorkoutTypeChange = (type) => {
        setSelectedWorkoutType(type);
    };

    const handleGoalChange = (e) => {
        setSelectedGoal(e.target.value);
    };

    const handleScheduleWorkout = () => {
        const time = prompt("Digite o horário (ex: 07:00):");
        if (time) {
            setScheduledWorkouts([...scheduledWorkouts, { time, workout: selectedWorkoutType }]);
            alert(`Treino agendado: ${selectedWorkoutType} às ${time}`);
        }
    };

    const handleCopyWorkout = (workout) => {
        alert(`Treino "${workout.description}" copiado para hoje!`);
    };

    const handleViewPlan = (plan) => {
        setSelectedPlan(plan);
    };

    const todayHistory = [
        { time: "07:00", description: "Running: 30 min (482 kcal burned)", type: "Cardio" },
        { time: "18:00", description: "Bench Press: 3 sets x 10 reps (200 kcal burned)", type: "Strength" },
    ];

    const yesterdayHistory = [
        { time: "08:00", description: "Cycling: 45 min (532 kcal burned)", type: "Cardio" },
        { time: "19:00", description: "Squats: 4 sets x 8 reps (250 kcal burned)", type: "Strength" },
    ];

    const weeklyHistory = [
        { date: "2025-09-14", description: "HIIT Session: 40 min (600 kcal burned)", type: "Cardio" },
        { date: "2025-09-13", description: "Full Body Strength: 50 min (400 kcal burned)", type: "Strength" },
    ];

    const exercises = [
        { name: "Running", description: "High-intensity cardio improving endurance.", calories: "965 kcal/hour" },
        { name: "Water Polo", description: "Vigorous water-based team sport.", calories: "839 kcal/hour" },
        { name: "Bicycling", description: "Outdoor or stationary cycling for leg strength.", calories: "710 kcal/hour" },
        { name: "Calisthenics", description: "Bodyweight exercises like push-ups.", calories: "710 kcal/hour" },
        { name: "Circuit Training", description: "Rotating exercises with minimal rest.", calories: "710 kcal/hour" },
        { name: "Jump Rope", description: "Cardio for coordination and calf strength.", calories: "671 kcal/hour" },
        { name: "Stationary Bicycling", description: "Intense indoor cycling intervals.", calories: "622 kcal/hour" },
        { name: "Rowing Machine", description: "Full-body cardio on a rower.", calories: "622 kcal/hour" },
        { name: "Aerobic Dance", description: "Rhythmic movements to music.", calories: "587 kcal/hour" },
        { name: "Swimming", description: "Low-impact full-body swim.", calories: "587 kcal/hour" },
        { name: "Jogging", description: "Moderate-pace running.", calories: "587 kcal/hour" },
        { name: "Hiking", description: "Outdoor walking on trails.", calories: "503 kcal/hour" },
    ];

    const substitutionSuggestions = [
        { original: "Running", alternative: "Cycling", calories: "965 vs 710 kcal/hour", benefits: "Lower impact on joints" },
        { original: "Running", alternative: "Swimming", calories: "965 vs 587 kcal/hour", benefits: "Full-body, no impact" },
    ];

    const recommendations = {
        build: "Focus on strength training with compound lifts to build muscle mass.",
        lose: "Combine cardio and HIIT for maximum calorie burn and fat loss.",
        endurance: "Prioritize long-duration cardio like running or cycling to improve stamina.",
    };

    const workoutPlans = {
        beginner: {
            name: "Dumbbell Only Full Body",
            description: "Ideal for home or gym, focusing on basic movements to build foundation.",
            days: [
                {
                    exercises: [
                        { exercise: "Dumbbell Squat", sets: 3, reps: "10" },
                        { exercise: "Dumbbell Bench Press", sets: 3, reps: "10" },
                        { exercise: "Dumbbell Row", sets: 3, reps: "10" },
                        { exercise: "Dumbbell Shoulder Press", sets: 3, reps: "10" },
                        { exercise: "Dumbbell Deadlift", sets: 3, reps: "10" },
                    ],
                },
                // Add more days similarly...
            ],
        },
        intermediate: {
            name: "PHUL Workout",
            description: "4-day split for size and strength, mixing power and hypertrophy.",
            days: [
                {
                    exercises: [
                        { exercise: "Barbell Bench Press", sets: 4, reps: "6" },
                        { exercise: "Incline Dumbbell Press", sets: 3, reps: "8" },
                        { exercise: "Cable Flyes", sets: 3, reps: "12" },
                        { exercise: "Close-Grip Bench Press", sets: 3, reps: "10" },
                        { exercise: "Skull Crushers", sets: 3, reps: "12" },
                    ],
                },
                // Add more days...
            ],
        },
        advanced: {
            name: "Push-Pull-Legs Split",
            description: "6-day advanced routine for experienced lifters focusing on volume.",
            days: [
                {
                    exercises: [
                        { exercise: "Squats", sets: 4, reps: "6-8" },
                        { exercise: "Bench Press", sets: 4, reps: "6-8" },
                        { exercise: "Pull-Ups", sets: 4, reps: "8-10" },
                        { exercise: "Deadlifts", sets: 3, reps: "4-6" },
                        { exercise: "Overhead Press", sets: 3, reps: "8-10" },
                    ],
                },
                // Add more days...
            ],
        },
    };

    const barData = {
        labels: ["Upper Body", "Lower Body", "Core", "Cardio"],
        datasets: [
            {
                label: "Focus (%)",
                data: [40, 30, 20, 10],
                backgroundColor: ["#34D399", "#FBBF24", "#F87171", "#60A5FA"],
                borderColor: ["#10B981", "#F59E0B", "#EF4444", "#3B82F6"],
                borderWidth: 1,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, max: 100 } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 p-6">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-extrabold text-gray-800 dark:text-white mb-8 text-center"
            >
                Visão Geral de Treinos
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Card: Visão Geral do Dia */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 flex flex-col lg:flex-row items-center justify-around"
                >
                    {/* Calorias Queimadas */}
                    <div className="text-center mb-6 lg:mb-0">
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">
                            Calorias Queimadas
                        </h3>
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="relative w-36 h-36 mx-auto"
                        >
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    className="text-gray-200 dark:text-gray-600"
                                    strokeWidth="12"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="60"
                                    cx="72"
                                    cy="72"
                                />
                                <circle
                                    className="text-indigo-500"
                                    strokeWidth="12"
                                    strokeDasharray="377"
                                    strokeDashoffset="calc(377 - (377 * 70 / 100))"
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="60"
                                    cx="72"
                                    cy="72"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  1200
                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                  /1700 kcal
                </span>
                            </div>
                        </motion.div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                            70% da meta
                        </p>
                    </div>

                    {/* Metas e Foco Muscular */}
                    <div className="flex flex-col space-y-4 text-gray-700 dark:text-gray-300 w-full lg:w-auto">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex justify-between items-center bg-gray-100/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg"
                        >
                            <span className="font-medium">Meta Diária:</span>
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                1700 kcal
              </span>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex justify-between items-center bg-gray-100/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg"
                        >
                            <span className="font-medium">Faltam:</span>
                            <span className="text-green-600 dark:text-green-400 font-bold">
                500 kcal
              </span>
                        </motion.div>
                        <div className="mt-4">
                            <h4 className="text-sm font-medium mb-2">Foco Muscular</h4>
                            <Bar data={barData} options={barOptions} />
                        </div>
                    </div>
                </motion.div>

                {/* Card: Adicionar Treino */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Adicionar Treino
                    </h3>
                    <div className="relative mb-4">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Buscar exercício (ex: running)..."
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300/50 dark:border-gray-600/50 bg-gray-50/50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                    </div>
                    {showSuggestions && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-4"
                        >
                            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                                Sugestões de Substituição
                            </h4>
                            {substitutionSuggestions.map((suggestion, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-gray-50/50 dark:bg-gray-700/50 p-3 rounded-lg mb-2"
                                >
                                    <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                                        Substituir {suggestion.original} por {suggestion.alternative}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {suggestion.calories} | {suggestion.benefits}
                                    </p>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                    <div className="flex space-x-3 mb-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleWorkoutTypeChange("Strength")}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedWorkoutType === "Strength"
                                    ? "bg-indigo-500 text-white shadow-md"
                                    : "bg-gray-100/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600/70"
                            }`}
                        >
                            <Dumbbell size={16} className="mr-1" /> Força
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleWorkoutTypeChange("Cardio")}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedWorkoutType === "Cardio"
                                    ? "bg-indigo-500 text-white shadow-md"
                                    : "bg-gray-100/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600/70"
                            }`}
                        >
                            <Bike size={16} className="mr-1" /> Cardio
                        </motion.button>
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-gray-50/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg flex items-center justify-between mb-4"
                    >
                        <div>
                            <p className="font-medium text-gray-800 dark:text-gray-100">
                                Exemplo: Running
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                965 kcal/hour
                            </p>
                        </div>
                        <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                            <Plus
                                className="text-green-500 cursor-pointer hover:text-green-600"
                                size={20}
                            />
                        </motion.div>
                    </motion.div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
                    >
                        <Plus size={20} className="mr-2" /> Registrar Treino
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleScheduleWorkout}
                        className="w-full mt-2 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
                    >
                        <Calendar size={20} className="mr-2" /> Agendar Treino
                    </motion.button>
                </motion.div>

                {/* Card: Histórico de Treinos */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Histórico de Treinos
                    </h3>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                        Hoje
                    </h4>
                    <ul className="space-y-3 mb-4">
                        {todayHistory.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="text-gray-700 dark:text-gray-300 text-sm flex justify-between items-center"
                            >
                <span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.time}
                  </span>{" "}
                    - {item.description}
                </span>
                                <motion.button
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleCopyWorkout(item)}
                                >
                                    <Copy className="text-indigo-500 hover:text-indigo-600" size={16} />
                                </motion.button>
                            </motion.li>
                        ))}
                    </ul>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                        Ontem
                    </h4>
                    <ul className="space-y-3 mb-4">
                        {yesterdayHistory.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="text-gray-700 dark:text-gray-300 text-sm flex justify-between items-center"
                            >
                <span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.time}
                  </span>{" "}
                    - {item.description}
                </span>
                                <motion.button
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleCopyWorkout(item)}
                                >
                                    <Copy className="text-indigo-500 hover:text-indigo-600" size={16} />
                                </motion.button>
                            </motion.li>
                        ))}
                    </ul>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                        Semana
                    </h4>
                    <ul className="space-y-3">
                        {weeklyHistory.map((item, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                className="text-gray-700 dark:text-gray-300 text-sm flex justify-between items-center"
                            >
                <span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.date}
                  </span>{" "}
                    - {item.description}
                </span>
                                <motion.button
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleCopyWorkout(item)}
                                >
                                    <Copy className="text-indigo-500 hover:text-indigo-600" size={16} />
                                </motion.button>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* Card: Planos de Treino e Recomendações */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Planos de Treino
                    </h3>
                    <div className="mb-4">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            Objetivo:
                        </label>
                        <select
                            value={selectedGoal}
                            onChange={handleGoalChange}
                            className="ml-2 p-2 rounded-lg bg-gray-100/50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 border border-gray-300/50 dark:border-gray-600/50"
                        >
                            <option value="build">Construir Músculo</option>
                            <option value="lose">Perder Gordura</option>
                            <option value="endurance">Melhorar Resistência</option>
                        </select>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                            {recommendations[selectedGoal]}
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {Object.entries(workoutPlans).map(([level, plan]) => (
                            <motion.div
                                key={level}
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleViewPlan(plan)}
                                className="border border-gray-200/50 dark:border-gray-600/50 rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-lg transition-all cursor-pointer"
                            >
                                <Target className="text-purple-500 mb-2" size={36} />
                                <p className="font-medium text-gray-800 dark:text-gray-100 text-center">
                                    {level.charAt(0).toUpperCase() + level.slice(1)}
                                </p>
                            </motion.div>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="border-2 border-dashed border-gray-300/50 dark:border-gray-600/50 rounded-lg p-4 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 hover:border-indigo-500 hover:text-indigo-500 transition-all"
                        >
                            <Plus size={36} className="mb-2" />
                            <p className="font-medium text-center">Criar Novo Plano</p>
                        </motion.button>
                    </div>
                    {selectedPlan && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-4 p-4 bg-gray-100/50 dark:bg-gray-700/50 rounded-lg"
                        >
                            <h4 className="text-sm font-medium mb-2">{selectedPlan.name}</h4>
                            <p className="text-xs mb-2">{selectedPlan.description}</p>
                            {selectedPlan.days.map((day, index) => (
                                <div key={index} className="mb-2">
                                    <p className="text-xs font-bold">Dia {index + 1}:</p>
                                    <ul className="list-disc pl-4 text-xs">
                                        {day.exercises.map((ex, i) => (
                                            <li key={i}>
                                                {ex.exercise}: {ex.sets} sets x {ex.reps} reps
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

export default Treinos;