const days = ['mon', 'tue', 'wed', 'thu', 'fri'];
let currentDayIndex = 0;

function showDay(dayId) {
    currentDayIndex = days.indexOf(dayId);

    // Оновлення кнопок
    document.querySelectorAll('.day-btn').forEach((btn, index) => {
        btn.classList.toggle('active', index === currentDayIndex);
    });

    // Оновлення контенту
    const scheduleContainers = document.querySelectorAll('.schedule-day');
    scheduleContainers.forEach(container => {
        container.classList.remove('active');
        if (container.id === dayId) {
            setTimeout(() => {
                container.classList.add('active');
            }, 50);
        }
    });
}

function nextDay() {
    currentDayIndex = (currentDayIndex + 1) % days.length;
    showDay(days[currentDayIndex]);
}

function prevDay() {
    currentDayIndex = (currentDayIndex - 1 + days.length) % days.length;
    showDay(days[currentDayIndex]);
}

function scrollToLesson(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Візуальний акцент
        element.style.borderColor = "#38bdf8";
        element.style.boxShadow = "0 0 30px rgba(56, 189, 248, 0.3)";
        setTimeout(() => {
            element.style.borderColor = "rgba(255, 255, 255, 0.1)";
            element.style.boxShadow = "none";
        }, 2000);
    }
}