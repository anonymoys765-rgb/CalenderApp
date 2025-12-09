const daysGrid = document.getElementById('days-grid');
const monthNameEvent = document.getElementById('month-name');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const todayBtn = document.getElementById('today-btn');
const modal = document.getElementById('event-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const saveEventBtn = document.getElementById('save-event-btn');
const eventTitleInput = document.getElementById('event-title');
const modalDateTitle = document.getElementById('modal-date-title');
const eventListPreview = document.getElementById('event-list-preview');

let currentDate = new Date();
let selectedDate = null;
let events = JSON.parse(localStorage.getItem('calendarEvents')) || {};

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function renderCalendar() {
    daysGrid.innerHTML = '';
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthNameEvent.innerText = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // Padding for days before the 1st
    for (let i = 0; i < firstDay; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('day', 'empty');
        daysGrid.appendChild(emptyDiv);
    }

    // Days of the month
    for (let i = 1; i <= lastDate; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        
        // Check if it's today
        const today = new Date();
        if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayDiv.classList.add('today');
        }

        const dayNum = document.createElement('div');
        dayNum.classList.add('day-number');
        dayNum.innerText = i;
        dayDiv.appendChild(dayNum);

        // Render events
        if (events[dateKey]) {
            events[dateKey].forEach(evt => {
                const eventEl = document.createElement('div');
                eventEl.classList.add('event-preview');
                eventEl.innerText = evt.title;
                dayDiv.appendChild(eventEl);
            });
        }

        dayDiv.addEventListener('click', () => openModal(dateKey));
        daysGrid.appendChild(dayDiv);
    }
}

function openModal(dateKey) {
    selectedDate = dateKey;
    const [y, m, d] = dateKey.split('-');
    modalDateTitle.innerText = `${months[parseInt(m) - 1]} ${parseInt(d)}, ${y}`;
    modal.classList.add('active');
    eventTitleInput.value = '';
    
    // Show existing events in modal
    eventListPreview.innerHTML = '';
    if (events[dateKey]) {
        events[dateKey].forEach(evt => {
            const item = document.createElement('div');
            item.classList.add('preview-item');
            item.innerText = evt.title;
            eventListPreview.appendChild(item);
        });
    }
    eventTitleInput.focus();
}

function closeModal() {
    modal.classList.remove('active');
    selectedDate = null;
}

function saveEvent() {
    if (!selectedDate || !eventTitleInput.value.trim()) return;

    if (!events[selectedDate]) {
        events[selectedDate] = [];
    }

    events[selectedDate].push({
        title: eventTitleInput.value.trim(),
        time: new Date().toISOString()
    });

    localStorage.setItem('calendarEvents', JSON.stringify(events));
    renderCalendar();
    closeModal();
}

// Event Listeners
prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

todayBtn.addEventListener('click', () => {
    currentDate = new Date();
    renderCalendar();
});

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

saveEventBtn.addEventListener('click', saveEvent);
eventTitleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') saveEvent();
});

// Initial Render
renderCalendar();
