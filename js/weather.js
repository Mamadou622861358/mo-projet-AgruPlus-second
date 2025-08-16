// Configuration de l'API météo
const API_KEY = 'VOTRE_CLE_API'; // À remplacer par votre clé API OpenWeatherMap
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Éléments du DOM
const locationInput = document.getElementById('location-input');
const searchBtn = document.getElementById('search-btn');
const updateTime = document.getElementById('update-time');

// Écouteurs d'événements
document.addEventListener('DOMContentLoaded', () => {
    // Charger la météo pour la localisation par défaut
    getWeatherData('Conakry');

    // Écouteur pour le bouton de recherche
    searchBtn.addEventListener('click', () => {
        const location = locationInput.value.trim();
        if (location) {
            getWeatherData(location);
        }
    });

    // Écouteur pour la touche Entrée dans le champ de recherche
    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const location = locationInput.value.trim();
            if (location) {
                getWeatherData(location);
            }
        }
    });
});

// Fonction pour récupérer les données météo
async function getWeatherData(location) {
    try {
        showLoadingState();

        // Récupérer les données météo actuelles
        const currentWeather = await fetch(
            `${BASE_URL}/weather?q=${location}&units=metric&appid=${API_KEY}&lang=fr`
        ).then(res => res.json());

        // Récupérer les prévisions
        const forecast = await fetch(
            `${BASE_URL}/forecast?q=${location}&units=metric&appid=${API_KEY}&lang=fr`
        ).then(res => res.json());

        // Mettre à jour l'interface
        updateCurrentWeather(currentWeather);
        updateForecast(forecast);
        updateAgricultureInsights(currentWeather, forecast);
        updateLastUpdateTime();

        hideLoadingState();
    } catch (error) {
        console.error('Erreur lors de la récupération des données météo:', error);
        showError('Impossible de récupérer les données météo. Veuillez réessayer.');
        hideLoadingState();
    }
}

// Fonction pour mettre à jour la météo actuelle
function updateCurrentWeather(data) {
    const mainCard = document.querySelector('.main-card');
    
    // Mettre à jour la localisation
    mainCard.querySelector('.location').textContent = `${data.name}, ${data.sys.country}`;
    
    // Mettre à jour la température
    mainCard.querySelector('.temp-value').textContent = Math.round(data.main.temp);
    
    // Mettre à jour l'icône météo
    const weatherIcon = mainCard.querySelector('.weather-icon i');
    updateWeatherIcon(weatherIcon, data.weather[0].id);
    
    // Mettre à jour les détails
    mainCard.querySelector('.condition').textContent = data.weather[0].description;
    mainCard.querySelector('.humidity').textContent = `Humidité: ${data.main.humidity}%`;
    mainCard.querySelector('.wind').textContent = `Vent: ${Math.round(data.wind.speed * 3.6)} km/h`;
}

// Fonction pour mettre à jour les prévisions
function updateForecast(data) {
    const forecastGrid = document.querySelector('.forecast-grid');
    forecastGrid.innerHTML = '';

    // Filtrer les prévisions pour avoir une prévision par jour
    const dailyForecasts = filterDailyForecasts(data.list);

    dailyForecasts.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('fr-FR', { weekday: 'long' });

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <h3>${dayName}</h3>
            <i class="fas fa-cloud-sun"></i>
            <div class="temp-range">
                <span class="high">${Math.round(forecast.main.temp_max)}°C</span>
                <span class="low">${Math.round(forecast.main.temp_min)}°C</span>
            </div>
            <p>${forecast.weather[0].description}</p>
        `;

        updateWeatherIcon(card.querySelector('i'), forecast.weather[0].id);
        forecastGrid.appendChild(card);
    });
}

// Fonction pour mettre à jour les conseils agricoles
function updateAgricultureInsights(current, forecast) {
    const insights = {
        planting: getPlantingConditions(current, forecast),
        irrigation: getIrrigationAdvice(current, forecast),
        pestRisk: getPestRiskLevel(current, forecast),
        rainfall: getRainfallForecast(forecast)
    };

    // Mettre à jour les cartes de conseils
    document.querySelectorAll('.insight-card').forEach(card => {
        const type = card.querySelector('h3').textContent.toLowerCase();
        const advice = insights[Object.keys(insights).find(key => 
            type.includes(key.toLowerCase())
        )];
        if (advice) {
            card.querySelector('p').textContent = advice;
        }
    });
}

// Fonctions utilitaires
function filterDailyForecasts(forecastList) {
    const dailyForecasts = [];
    const seen = new Set();

    forecastList.forEach(forecast => {
        const date = new Date(forecast.dt * 1000).toLocaleDateString();
        if (!seen.has(date)) {
            seen.add(date);
            dailyForecasts.push(forecast);
        }
    });

    return dailyForecasts.slice(0, 7); // Retourner 7 jours de prévisions
}

function updateWeatherIcon(iconElement, weatherId) {
    // Mapper les codes météo aux classes d'icônes
    const iconMap = {
        200: 'fa-bolt',
        300: 'fa-cloud-rain',
        500: 'fa-rain',
        600: 'fa-snowflake',
        700: 'fa-smog',
        800: 'fa-sun',
        801: 'fa-cloud-sun',
        802: 'fa-cloud',
    };

    const iconClass = Object.entries(iconMap).find(([code]) => 
        weatherId >= parseInt(code) && weatherId < parseInt(code) + 100
    )?.[1] || 'fa-cloud';

    iconElement.className = `fas ${iconClass}`;
}

function updateLastUpdateTime() {
    const now = new Date();
    updateTime.textContent = now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Fonctions pour les conseils agricoles
function getPlantingConditions(current, forecast) {
    const temp = current.main.temp;
    const humidity = current.main.humidity;

    if (temp >= 20 && temp <= 30 && humidity >= 60) {
        return 'Conditions favorables pour la plantation';
    } else if (temp > 30) {
        return 'Température trop élevée, attendez des conditions plus fraîches';
    } else {
        return 'Conditions moyennes, surveillez l\'évolution';
    }
}

function getIrrigationAdvice(current, forecast) {
    const willRainSoon = forecast.list.slice(0, 3).some(f => 
        f.weather[0].id >= 500 && f.weather[0].id < 600
    );

    if (willRainSoon) {
        return 'Pluie prévue prochainement, irrigation non nécessaire';
    } else if (current.main.humidity < 50) {
        return 'Irrigation recommandée dans les prochaines 24h';
    } else {
        return 'Conditions d\'humidité satisfaisantes';
    }
}

function getPestRiskLevel(current, forecast) {
    const temp = current.main.temp;
    const humidity = current.main.humidity;

    if (temp > 25 && humidity > 70) {
        return 'Risque élevé d\'infestation, surveillance recommandée';
    } else if (temp > 20 && humidity > 60) {
        return 'Risque modéré d\'infestation';
    } else {
        return 'Faible risque d\'infestation';
    }
}

function getRainfallForecast(forecast) {
    const rainDays = forecast.list.filter(f => 
        f.weather[0].id >= 500 && f.weather[0].id < 600
    );

    if (rainDays.length > 0) {
        const nextRainDay = new Date(rainDays[0].dt * 1000);
        const day = nextRainDay.toLocaleDateString('fr-FR', { weekday: 'long' });
        return `Prévisions de pluie pour ${day}`;
    } else {
        return 'Pas de pluie prévue dans les prochains jours';
    }
}

// Fonctions d'interface utilisateur
function showLoadingState() {
    document.querySelector('.weather-container').classList.add('loading');
}

function hideLoadingState() {
    document.querySelector('.weather-container').classList.remove('loading');
}

function showError(message) {
    const alertsContainer = document.querySelector('.alerts-container');
    const alert = document.createElement('div');
    alert.className = 'alert error';
    alert.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <div class="alert-content">
            <h3>Erreur</h3>
            <p>${message}</p>
        </div>
    `;

    alertsContainer.insertBefore(alert, alertsContainer.firstChild);

    // Supprimer l'alerte après 5 secondes
    setTimeout(() => {
        alert.remove();
    }, 5000);
}