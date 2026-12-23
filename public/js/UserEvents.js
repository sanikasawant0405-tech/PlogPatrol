// script.js

window.onload = function () {
    // Retrieve userId from localStorage
    loggedInUserId = localStorage.getItem('userId');

    if (loggedInUserId) {
        console.log('User logged in:', loggedInUserId);
    } else {
        console.log('No user logged in');
    }

    fetchAllEvents();
    document.getElementById('search-button').addEventListener('click', searchEvents);
    document.getElementById('apply-filter').addEventListener('click', applyFilters);
    document.getElementById('login-form').addEventListener('submit', handleLogin);
};

// Global variable to store logged-in user ID
let loggedInUserId = null;

// Function to handle user login
function handleLogin(event) {
    event.preventDefault(); // Prevent the default form submission

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Send a POST request to the server with the login credentials
    fetch('/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    })
    .then((response) => response.json())
    .then((data) => {
        if (data.userId) {
            loggedInUserId = data.userId;
            alert('Login successful!');
            window.location.href = '/'; // Redirect to homepage
        } else {
            alert(data.message || 'Login failed.');
        }
    })
    .catch((error) => console.error('Login error:', error));
}

// Function to fetch all events from the server
function fetchAllEvents() {
    fetch('/UpcomingEvents')
        .then((response) => response.json())
        .then((data) => displayEvents(data))
        .catch((error) => console.error('Error fetching events:', error));
}




// Function to join an event
function joinEvent(event) {
    const eventId = event.target.closest('.event').dataset.eventId;

    // Retrieve the u_uid from localStorage to ensure it's set
    //const userUid = req.session.unm;//localStorage.getItem('userUid'); // Use 'u_uid' instead of 'u_srno'
   console.log(userUid);
    //console.log(userUid)
    if (!userUid) {
        alert('Please log in to join an event.');
        return;
    }

    // Send the userUid and eventId to the server
    fetch('/joinEvent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userUid, eventId }),
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
        fetchAllEvents(); // Refresh events list to reflect changes
    })
    .catch(error => {
        console.error('Join event error:', error);
        alert('Error joining event. Please try again.');
    });
}


// Display events in the UI
function displayEvents(eventsData) {
    const eventsList = document.getElementById('events-list');
    eventsList.innerHTML = '';  // Clear previous events

    if (eventsData.length > 0) {
        eventsData.forEach(event => {
            const eventDiv = document.createElement('div');
            eventDiv.classList.add('event');
            eventDiv.dataset.eventId = event.e_srno;  // Set event ID as data attribute

            eventDiv.innerHTML = `
                <img src="${event.image || 'images/Image1.jpg'}" alt="${event.title}" class="event-image">
                <div class="event-details">
                    <h2>${event.title || event.e_name}</h2>
                    <p><strong>Date:</strong> ${event.date || event.e_date} (${event.e_day || ''})</p>
                    <p><strong>Location:</strong> ${event.location || event.e_loc}</p>
                    <p>${event.description || event.e_desc}</p>
                    <button class="join-event-btn">Join Event</button>
                </div>
            `;

            eventsList.appendChild(eventDiv);
        });

        // Add event listeners for 'Join Event' buttons
        document.querySelectorAll('.join-event-btn').forEach(button => {
            button.addEventListener('click', joinEvent);
        });
    } else {
        eventsList.innerHTML = '<p>No upcoming events available.</p>';
    }
}


// Function to search for events based on user input
function searchEvents() {
    const query = document.getElementById('search-bar').value.trim();
    fetch(`/searchEvents?query=${encodeURIComponent(query)}`)
        .then((response) => response.json())
        .then((data) => displayEvents(data))
        .catch((error) => console.error('Search error:', error));
}

// Function to apply filters on the events
function applyFilters() {
    const title = document.getElementById('filter-title').value.trim();
    const location = document.getElementById('filter-location').value.trim();
    const date = document.getElementById('filter-date').value;

    fetch(`/filterEvents?title=${encodeURIComponent(title)}&location=${encodeURIComponent(location)}&date=${date}`)
        .then((response) => response.json())
        .then((data) => displayEvents(data))
        .catch((error) => console.error('Filter error:', error));
}

function handleLogin(event) {
    event.preventDefault(); // Prevent default form submission

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.userId) { // Check if userId exists in the response
            console.log('Login successful, userId:', data.userId);
            localStorage.setItem('userId', data.userId); // Store in localStorage
            loggedInUserId = data.userId; // Update global variable
            alert('Login successful!');
            window.location.href = '/'; // Redirect to homepage
        } else {
            alert(data.message || 'Login failed.');
        }
    })
    .catch(error => {
        console.error('Login error:', error);
        alert('Error logging in. Please try again.');
    });
}

function logout() {
    localStorage.removeItem('userId'); // Clear localStorage
    loggedInUserId = null; // Clear global variable
    alert('You have logged out.');
    window.location.href = '/'; // Redirect to homepage
}


