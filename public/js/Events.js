// script.js
window.onload = function() {
    fetchAllEvents();

    document.getElementById('search-button').addEventListener('click', searchEvents);
    document.getElementById('apply-filter').addEventListener('click', applyFilters);
};

// Sample events data (replace this with your actual data source or fetch from the server)
const events = [
    {
        title: 'Park Clean-up Day',
        date: '2024-10-25',
        location: 'City Park',
        description: 'Join us for a day of cleaning up the park and enjoying nature!',
        image: 'images/sample-event.jpg'
    },
    {
        title: 'Beach Clean-up',
        date: '2024-11-01',
        location: 'Sunny Beach',
        description: 'Help us clean the beach and protect marine life!',
        image: 'images/sample-event.jpg'
    },
    {
        title: 'Community Run',
        date: '2024-11-15',
        location: 'Downtown',
        description: 'Participate in a fun run to promote fitness and environmental awareness!',
        image: 'images/sample-event.jpg'
    }
];

// Function to fetch all events from the server
function fetchAllEvents() {
    fetch('/UpcomingEvents')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Call displayEvents to render fetched data or sample data if the fetch fails
            displayEvents(data.length > 0 ? data : events);
        })
        .catch(error => {
            console.error('Error fetching events:', error);
            // In case of error, render the sample events
            displayEvents(events);
        });
}

// Function to display events in the UI
function displayEvents(eventsData) {
    const eventsList = document.getElementById('events-list');
    eventsList.innerHTML = ''; // Clear existing events

    if (eventsData.length > 0) {
        eventsData.forEach(event => {
            const eventDiv = document.createElement('div');
            eventDiv.classList.add('event');

            eventDiv.innerHTML = `
                <img src="${event.image || 'images/Image1.jpg'}" alt="${event.title}" class="event-image">
                <div class="event-details">
                    <h2>${event.title || event.e_name}</h2>
                    <p><strong>Date:</strong> ${event.date || event.e_date} (${event.e_day || ''})</p>
                    <p><strong>Location:</strong> ${event.location || event.e_loc}</p>
                    <p>${event.description || event.e_desc}</p>

                </div>
            `;

            eventsList.appendChild(eventDiv);
        });
    } else {
        eventsList.innerHTML = '<p>No upcoming events available.</p>';
    }
}

// Function to search for events based on user input
function searchEvents() {
    const searchQuery = document.getElementById('search-bar').value.trim();
    fetch(`/searchEvents?query=${encodeURIComponent(searchQuery)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            displayEvents(data);
        })
        .catch(error => console.error('Error fetching events:', error));
}

// Function to apply filters on the events
function applyFilters() {
    const titleFilter = document.getElementById('filter-title').value.trim();
    const locationFilter = document.getElementById('filter-location').value.trim();
    const dateFilter = document.getElementById('filter-date').value;

    fetch(`/filterEvents?title=${encodeURIComponent(titleFilter)}&location=${encodeURIComponent(locationFilter)}&date=${dateFilter}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            displayEvents(data);
        })
        .catch(error => console.error('Error fetching filtered events:', error));
}
