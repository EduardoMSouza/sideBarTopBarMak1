import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Utensils,
    Apple,
    Plus,
    Copy,
    Calendar,
    Target,
    PieChart,
} from "lucide-react";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dieta() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMealType, setSelectedMealType] = useState("Breakfast");
    const [selectedGoal, setSelectedGoal] = useState("maintain");
    const [scheduledMeals, setScheduledMeals] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setShowSuggestions(e.target.value.toLowerCase().includes("salad"));
    };

    const handleMealTypeChange = (type) => {
        setSelectedMealType(type);
    };

    const handleGoalChange = (e) => {
        setSelectedGoal(e.target.value);
    };

    const handleScheduleMeal = () => {
        const time = prompt("Digite o horário (ex: 08:00):");
        if (time) {
            setScheduledMeals([...scheduledMeals, { time, meal: selectedMealType }]);
            alert(`Refeição agendada: ${selectedMealType} às ${time}`);
        }
    };

    const handleCopyMeal = (meal) => {
        alert(`Refeição "${meal.description}" copiada para hoje!`);
    };

    const handleViewPlan = (plan) => {
        setSelectedPlan(plan);
    };

    const todayMeals = [
        { time: "07:30", description: "Oatmeal with Berries: 300 kcal", type: "Breakfast" },
        { time: "12:00", description: "Grilled Chicken Salad: 450 kcal", type: "Lunch" },
    ];

    const yesterdayMeals = [
        { time: "08:00", description: "Greek Yogurt with Honey: 250 kcal", type: "Breakfast" },
        { time: "13:00", description: "Quinoa Bowl: 400 kcal", type: "Lunch" },
    ];

    const weeklyMeals = [
        { date: "2025-09-14", description: "Salmon with Veggies: 500 kcal", type: "Dinner" },
        { date: "2025-09-13", description: "Vegetarian Stir-Fry: 350 kcal", type: "Dinner" },
    ];

    const foods = [
        { name: "Oatmeal", description: "High-fiber breakfast option.", calories: "150 kcal/serving" },
        { name: "Grilled Chicken", description: "Lean protein for muscle repair.", calories: "165 kcal/100g" },
        { name: "Quinoa", description: "Nutrient-dense grain for energy.", calories: "120 kcal/100g" },
        { name: "Salmon", description: "Rich in omega-3 fatty acids.", calories: "206 kcal/100g" },
        { name: "Greek Yogurt", description: "Probiotic-rich dairy.", calories: "100 kcal/100g" },
        { name: "Avocado", description: "Healthy fats for satiety.", calories: "160 kcal/100g" },
        { name: "Broccoli", description: "Low-calorie, high-fiber vegetable.", calories: "35 kcal/100g" },
        { name: "Brown Rice", description: "Complex carbs for sustained energy.", calories: "110 kcal/100g" },
    ];

    const substitutionSuggestions = [
        { original: "Salad", alternative: "Vegetable Soup", calories: "100 vs 80 kcal/serving", benefits: "Warming, nutrient-dense" },
        { original: "Salad", alternative: "Quinoa Bowl", calories: "100 vs 120 kcal/serving", benefits: "Higher protein content" },
    ];

    const recommendations = {
        maintain: "Balance carbs, proteins, and fats for steady energy and health.",
        lose: "Focus on low-calorie, high-fiber foods to promote satiety.",
        gain: "Increase protein and calorie-dense foods to support muscle growth.",
    };

    const mealPlans = {
        beginner: {
            name: "Basic Balanced Diet",
            description: "Simple meals for beginners focusing on balanced nutrition.",
            days: [
                {
                    meals: [
                        { meal: "Oatmeal with Fruit", type: "Breakfast", calories: "200 kcal" },
                        { meal: "Chicken Salad", type: "Lunch", calories: "400 kcal" },
                        { meal: "Grilled Fish with Veggies", type: "Dinner", calories: "450 kcal" },
                    ],
                },
            ],
        },
        intermediate: {
            name: "High Protein Plan",
            description: "Protein-focused meals for muscle maintenance and growth.",
            days: [
                {
                    meals: [
                        { meal: "Greek Yogurt with Nuts", type: "Breakfast", calories: "300 kcal" },
                        { meal: "Turkey Wrap", type: "Lunch", calories: "500 kcal" },
                        { meal: "Salmon with Quinoa", type: "Dinner", calories: "550 kcal" },
                    ],
                },
            ],
        },
        advanced: {
            name: "Keto Diet Plan",
            description: "Low-carb, high-fat meals for advanced dietary goals.",
            days: [
                {
                    meals: [
                        { meal: "Avocado Egg Bake", type: "Breakfast", calories: "350 kcal" },
                        { meal: "Cobb Salad", type: "Lunch", calories: "600 kcal" },
                        { meal: "Steak with Asparagus", type: "Dinner", calories: "700 kcal" },
                    ],
                },
            ],
        },
    };

    const pieData = {
        labels: ["Carbs", "Protein", "Fat"],
        datasets: [
            {
                label: "Macronutrients (%)",
                data: [50, 30, 20],
                backgroundColor: ["#34D399", "#FBBF24", "#F87171"],
                borderColor: ["#10B981", "#F59E0B", "#EF4444"],
                borderWidth: 1,
            },
        ],
    };

    const pieOptions = {
        responsive: true,
        plugins: { legend: { position: "top" } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 p-6">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-extrabold text-gray-800 dark:text-white mb-8 text-center"
            >
                Visão Geral da Dieta
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Card: Visão Geral do Dia */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 flex flex-col lg:flex-row items-center justify-around"
                >
                    {/* Calorias Consumidas */}
                    <div className="text-center mb-6 lg:mb-0">
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">
                            Calorias Consumidas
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
                                    strokeDashoffset="calc(377 - (377 * 65 / 100))"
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
                                    1300
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    /2000 kcal
                                </span>
                            </div>
                        </motion.div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                            65% da meta
                        </p>
                    </div>

                    {/* Metas e Distribuição de Macronutrientes */}
                    <div className="flex flex-col space-y-4 text-gray-700 dark:text-gray-300 w-full lg:w-auto">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex justify-between items-center bg-gray-100/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg"
                        >
                            <span className="font-medium">Meta Diária:</span>
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                                2000 kcal
                            </span>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex justify-between items-center bg-gray-100/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg"
                        >
                            <span className="font-medium">Faltam:</span>
                            <span className="text-green-600 dark:text-green-400 font-bold">
                                700 kcal
                            </span>
                        </motion.div>
                        <div className="mt-4">
                            <h4 className="text-sm font-medium mb-2">Distribuição de Macronutrientes</h4>
                            <Pie data={pieData} options={pieOptions} />
                        </div>
                    </div>
                </motion.div>

                {/* Card: Adicionar Refeição */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Adicionar Refeição
                    </h3>
                    <div className="relative mb-4">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Buscar alimento (ex: salad)..."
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
                            onClick={() => handleMealTypeChange("Breakfast")}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedMealType === "Breakfast"
                                    ? "bg-indigo-500 text-white shadow-md"
                                    : "bg-gray-100/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600/70"
                            }`}
                        >
                            <Utensils size={16} className="mr-1" /> Café da Manhã
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleMealTypeChange("Lunch")}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedMealType === "Lunch"
                                    ? "bg-indigo-500 text-white shadow-md"
                                    : "bg-gray-100/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-600/70"
                            }`}
                        >
                            <Apple size={16} className="mr-1" /> Almoço
                        </motion.button>
                    </div>
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-gray-50/50 dark:bg-gray-700/50 backdrop-blur-sm p-4 rounded-lg flex items-center justify-between mb-4"
                    >
                        <div>
                            <p className="font-medium text-gray-800 dark:text-gray-100">
                                Exemplo: Oatmeal
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                150 kcal/serving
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
                        <Plus size={20} className="mr-2" /> Registrar Refeição
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleScheduleMeal}
                        className="w-full mt-2 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center"
                    >
                        <Calendar size={20} className="mr-2" /> Agendar Refeição
                    </motion.button>
                </motion.div>

                {/* Card: Histórico de Refeições */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Histórico de Refeições
                    </h3>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                        Hoje
                    </h4>
                    <ul className="space-y-3 mb-4">
                        {todayMeals.map((item, index) => (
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
                                    onClick={() => handleCopyMeal(item)}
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
                        {yesterdayMeals.map((item, index) => (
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
                                    onClick={() => handleCopyMeal(item)}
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
                        {weeklyMeals.map((item, index) => (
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
                                    onClick={() => handleCopyMeal(item)}
                                >
                                    <Copy className="text-indigo-500 hover:text-indigo-600" size={16} />
                                </motion.button>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* Card: Planos de Dieta e Recomendações */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6"
                >
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
                        Planos de Dieta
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
                            <option value="maintain">Manter Peso</option>
                            <option value="lose">Perder Peso</option>
                            <option value="gain">Ganhar Massa</option>
                        </select>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                            {recommendations[selectedGoal]}
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {Object.entries(mealPlans).map(([level, plan]) => (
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
                                        {day.meals.map((meal, i) => (
                                            <li key={i}>
                                                {meal.meal} ({meal.type}): {meal.calories}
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

export default Dieta;