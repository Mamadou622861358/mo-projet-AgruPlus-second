// Gestion de l'état du calendrier
let currentDate = new Date();
let currentView = 'month';
let tasks = JSON.parse(localStorage.getItem('agriculturalTasks')) || [];

// Éléments DOM
const calendarBody = document.getElementById('calendar-body');
const currentMonthElement = document.getElementById('current-month');
const taskList = document.querySelector('.task-list');
const taskModal = document.getElementById('task-modal');
const taskForm = document.getElementById('task-form');

// Configuration des catégories
const categories = {
    semis: { color: '#4CAF50', icon: '🌱' },
    irrigation: { color: '#2196F3', icon: '💧' },
    recolte: { color: '#FFC107', icon: '🌾' },
    maintenance: { color: '#9C27B0', icon: '🔧' }
};

// Initialisation du calendrier
function initCalendar() {
    updateCalendarHeader();
    renderCalendar();
    renderUpcomingTasks();
    setupEventListeners();
}

// Mise à jour de l'en-tête du calendrier
function updateCalendarHeader() {
    const options = { month: 'long', year: 'numeric' };
    currentMonthElement.textContent = currentDate.toLocaleDateString('fr-FR', options);
}

// Rendu du calendrier
function renderCalendar() {
    calendarBody.innerHTML = '';
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startingDay = firstDay.getDay() || 7; // Ajustement pour commencer par lundi

    // Jours du mois précédent
    const prevMonthDays = startingDay - 1;
    const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
    for (let i = prevMonthDays - 1; i >= 0; i--) {
        createDayElement(new Date(prevMonth.getFullYear(), prevMonth.getMonth(), prevMonth.getDate() - i), true);
    }

    // Jours du mois actuel
    for (let day = 1; day <= lastDay.getDate(); day++) {
        createDayElement(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
    }

    // Jours du mois suivant
    const remainingDays = 42 - (prevMonthDays + lastDay.getDate()); // 42 = 6 semaines * 7 jours
    for (let day = 1; day <= remainingDays; day++) {
        createDayElement(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, day), true);
    }
}

// Création d'un élément jour
function createDayElement(date, isOtherMonth = false) {
    const dayElement = document.createElement('div');
    dayElement.className = `calendar-day${isOtherMonth ? ' other-month' : ''}`;
    if (date.toDateString() === new Date().toDateString()) {
        dayElement.classList.add('today');
    }

    // En-tête du jour
    const dayHeader = document.createElement('div');
    dayHeader.className = 'day-header';
    dayHeader.textContent = date.getDate();
    dayElement.appendChild(dayHeader);

    // Tâches du jour
    const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.date);
        return taskDate.toDateString() === date.toDateString();
    });

    dayTasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'day-task';
        taskElement.style.backgroundColor = categories[task.category].color;
        taskElement.textContent = `${categories[task.category].icon} ${task.title}`;
        taskElement.title = task.description || task.title;
        dayElement.appendChild(taskElement);
    });

    dayElement.addEventListener('click', () => openTaskModal(date));
    calendarBody.appendChild(dayElement);
}

// Rendu des tâches à venir
function renderUpcomingTasks() {
    const upcomingTasks = tasks
        .filter(task => new Date(task.date) >= new Date())
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);

    taskList.innerHTML = '';
    upcomingTasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'upcoming-task';
        const taskDate = new Date(task.date).toLocaleDateString('fr-FR');
        taskElement.innerHTML = `
            <span class="task-category" style="background-color: ${categories[task.category].color}">
                ${categories[task.category].icon}
            </span>
            <div class="task-info">
                <div class="task-title">${task.title}</div>
                <div class="task-date">${taskDate}</div>
            </div>
        `;
        taskList.appendChild(taskElement);
    });
}

// Gestion du modal de tâche
function openTaskModal(date) {
    const taskDateInput = taskForm.querySelector('[name="date"]');
    taskDateInput.value = date.toISOString().split('T')[0];
    taskModal.style.display = 'block';
}

function closeTaskModal() {
    taskModal.style.display = 'none';
    taskForm.reset();
}

// Gestion des événements
function setupEventListeners() {
    // Navigation dans le calendrier
    document.getElementById('prev-month').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendarHeader();
        renderCalendar();
    });

    document.getElementById('next-month').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendarHeader();
        renderCalendar();
    });

    // Changement de vue
    document.querySelectorAll('.view-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.view-btn.active').classList.remove('active');
            button.classList.add('active');
            currentView = button.dataset.view;
            renderCalendar();
        });
    });

    // Gestion du formulaire de tâche
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(taskForm);
        const newTask = {
            id: Date.now(),
            title: formData.get('title'),
            date: formData.get('date'),
            category: formData.get('category'),
            description: formData.get('description'),
            reminder: formData.get('reminder')
        };

        tasks.push(newTask);
        localStorage.setItem('agriculturalTasks', JSON.stringify(tasks));

        closeTaskModal();
        renderCalendar();
        renderUpcomingTasks();
        showNotification('Tâche ajoutée avec succès');

        // Gestion des rappels
        if (newTask.reminder !== 'none') {
            scheduleReminder(newTask);
        }
    });

    // Fermeture du modal
    document.querySelector('.cancel-btn').addEventListener('click', closeTaskModal);
    window.addEventListener('click', (e) => {
        if (e.target === taskModal) {
            closeTaskModal();
        }
    });

    // Ajout de nouvelle tâche
    document.getElementById('add-task').addEventListener('click', () => {
        openTaskModal(new Date());
    });
}

// Gestion des notifications
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Gestion des rappels
function scheduleReminder(task) {
    const taskDate = new Date(task.date);
    let reminderDate;

    switch (task.reminder) {
        case '1day':
            reminderDate = new Date(taskDate.getTime() - 24 * 60 * 60 * 1000);
            break;
        case '3days':
            reminderDate = new Date(taskDate.getTime() - 3 * 24 * 60 * 60 * 1000);
            break;
        case '1week':
            reminderDate = new Date(taskDate.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
    }

    if ('Notification' in window && Notification.permission === 'granted') {
        const timeUntilReminder = reminderDate.getTime() - Date.now();
        if (timeUntilReminder > 0) {
            setTimeout(() => {
                new Notification('Rappel de tâche agricole', {
                    body: `Rappel: ${task.title} prévu pour ${new Date(task.date).toLocaleDateString('fr-FR')}`,
                    icon: '/images/logo.png'
                });
            }, timeUntilReminder);
        }
    }
}

// Demande de permission pour les notifications
if ('Notification' in window) {
    Notification.requestPermission();
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', initCalendar);