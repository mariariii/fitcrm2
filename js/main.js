// FitCRM - Client Management System
// Main JavaScript file for handling all client operations

// Initialize clients array from localStorage
function getClients() {
    const clients = localStorage.getItem('fitcrmClients');
    return clients ? JSON.parse(clients) : [];
}

// Save clients to localStorage
function saveClients(clients) {
    localStorage.setItem('fitcrmClients', JSON.stringify(clients));
}

// Generate unique ID for clients
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// PAGE 1: Add Client Form
if (document.getElementById('indexBody')) {
    const form = document.getElementById('indexBody');
    const submitBtn = document.getElementById('submit');

    // Form validation
    function validateForm() {
        const fullName = document.getElementById('FullName').value.trim();
        const age = document.getElementById('Age').value;
        const email = document.getElementById('Email').value.trim();
        const phone = document.getElementById('PhoneNumber').value.trim();
        const startDate = document.getElementById('StartDate').value;

        // Check required fields
        if (!fullName || !age || !email || !phone || !startDate) {
            alert('Please fill in all required fields');
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return false;
        }

        // Validate age
        if (age < 1 || age > 120) {
            alert('Please enter a valid age');
            return false;
        }

        return true;
    }

    // Add client event
    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const clientData = {
            id: generateId(),
            fullName: document.getElementById('FullName').value.trim(),
            age: document.getElementById('Age').value,
            gender: document.getElementById('Gender').value,
            email: document.getElementById('Email').value.trim(),
            phone: document.getElementById('PhoneNumber').value.trim(),
            goal: document.getElementById('Goal').value,
            startDate: document.getElementById('StartDate').value,
            trainingHistory: [],
            createdAt: new Date().toISOString()
        };

        const clients = getClients();
        clients.push(clientData);
        saveClients(clients);

        alert('Client added successfully!');
        
        // Clear form
        document.getElementById('FullName').value = '';
        document.getElementById('Age').value = '';
        document.getElementById('Email').value = '';
        document.getElementById('PhoneNumber').value = '';
        document.getElementById('StartDate').value = '';
        
        // Redirect to client list
        window.location.href = 'page2.html';
    });
}

// PAGE 2: Client List View
if (document.getElementById('clientTable')) {
    const table = document.getElementById('clientTable');

    // Load and display clients
    function loadClients() {
        const clients = getClients();
        
        // Clear existing rows (except header)
        while (table.rows.length > 1) {
            table.deleteRow(1);
        }

        // Add client rows
        clients.forEach((client, index) => {
            const row = table.insertRow(-1);
            row.dataset.clientId = client.id;
            row.style.cursor = 'pointer';

            // Add cells
            const nameCell = row.insertCell(0);
            nameCell.setAttribute('data-label', 'Full Name');
            nameCell.textContent = client.fullName;

            const emailCell = row.insertCell(1);
            emailCell.setAttribute('data-label', 'Email');
            emailCell.textContent = client.email;

            const phoneCell = row.insertCell(2);
            phoneCell.setAttribute('data-label', 'Phone Number');
            phoneCell.textContent = client.phone;

            const goalCell = row.insertCell(3);
            goalCell.setAttribute('data-label', 'Fitness Goal');
            goalCell.textContent = client.goal;

            const dateCell = row.insertCell(4);
            dateCell.setAttribute('data-label', 'Start Date');
            dateCell.textContent = client.startDate;

            const editCell = row.insertCell(5);
            editCell.setAttribute('data-label', 'Edit');
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.onclick = function(e) {
                e.stopPropagation();
                editClient(client.id);
            };
            editCell.appendChild(editBtn);

            const deleteCell = row.insertCell(6);
            deleteCell.setAttribute('data-label', 'Delete');
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = function(e) {
                e.stopPropagation();
                deleteClient(client.id);
            };
            deleteCell.appendChild(deleteBtn);

            // Make row clickable to view details
            row.addEventListener('click', function() {
                viewClient(client.id);
            });
        });
    }

    // Edit client
    function editClient(clientId) {
        const clients = getClients();
        const client = clients.find(c => c.id === clientId);
        
        if (!client) {
            alert('Client not found');
            return;
        }

        // Prompt for new values
        const newName = prompt('Enter full name:', client.fullName);
        if (newName === null) return; // Cancelled

        const newEmail = prompt('Enter email:', client.email);
        if (newEmail === null) return;

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(newEmail)) {
            alert('Please enter a valid email address');
            return;
        }

        const newPhone = prompt('Enter phone number:', client.phone);
        if (newPhone === null) return;

        const newGoal = prompt('Enter fitness goal (Weight Loss/Muscle Gain/General Fitness):', client.goal);
        if (newGoal === null) return;

        const newStartDate = prompt('Enter start date (YYYY-MM-DD):', client.startDate);
        if (newStartDate === null) return;

        // Update client
        client.fullName = newName.trim() || client.fullName;
        client.email = newEmail.trim() || client.email;
        client.phone = newPhone.trim() || client.phone;
        client.goal = newGoal.trim() || client.goal;
        client.startDate = newStartDate || client.startDate;

        saveClients(clients);
        loadClients();
        alert('Client updated successfully!');
    }

    // Delete client
    function deleteClient(clientId) {
        if (!confirm('Are you sure you want to delete this client? This action cannot be undone.')) {
            return;
        }

        let clients = getClients();
        clients = clients.filter(c => c.id !== clientId);
        saveClients(clients);
        loadClients();
        alert('Client deleted successfully!');
    }

    // View client details
    function viewClient(clientId) {
        window.location.href = `page3.html?id=${clientId}`;
    }

    // Search functionality (already exists in HTML, just needs to work with dynamic data)
    window.searchTable = function() {
        const input = document.getElementById('search');
        const filter = input.value.toLowerCase();
        const rows = table.getElementsByTagName('tr');

        for (let i = 1; i < rows.length; i++) {
            const cells = rows[i].getElementsByTagName('td');
            let found = false;

            for (let j = 0; j < cells.length; j++) {
                const cellText = cells[j].textContent || cells[j].innerText;
                if (cellText.toLowerCase().indexOf(filter) > -1) {
                    found = true;
                    break;
                }
            }

            rows[i].style.display = found ? '' : 'none';
        }
    };

    // Load clients on page load
    loadClients();
}

// PAGE 3: Client Detail View
if (document.getElementById('clientDetail')) {
    const urlParams = new URLSearchParams(window.location.search);
    const clientId = urlParams.get('id');

    if (!clientId) {
        alert('No client specified');
        window.location.href = 'page2.html';
    } else {
        loadClientDetails(clientId);
    }

    function loadClientDetails(clientId) {
        const clients = getClients();
        const client = clients.find(c => c.id === clientId);

        if (!client) {
            alert('Client not found');
            window.location.href = 'page2.html';
            return;
        }

        // Display client information
        document.getElementById('clientName').textContent = client.fullName;
        document.getElementById('clientEmail').textContent = client.email;
        document.getElementById('clientPhone').textContent = client.phone;
        document.getElementById('clientGoal').textContent = client.goal;
        document.getElementById('clientStartDate').textContent = formatDate(client.startDate);

        // Display training history
        const historyList = document.getElementById('trainingHistory');
        if (client.trainingHistory && client.trainingHistory.length > 0) {
            historyList.innerHTML = '';
            client.trainingHistory.forEach(entry => {
                const li = document.createElement('li');
                li.textContent = `${formatDate(entry.date)}: ${entry.description}`;
                historyList.appendChild(li);
            });
        } else {
            historyList.innerHTML = '<li>No training history yet</li>';
        }

        // Fetch exercises from Wger API
        fetchExercises(client.goal);
    }

    async function fetchExercises(goal) {
        const exercisesList = document.getElementById('exercisesList');
        exercisesList.innerHTML = '<li>Loading exercises...</li>';

        try {
            // Fetch exercises from Wger API
            const response = await fetch('https://wger.de/api/v2/exercise/?language=2&limit=20');
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                // Get 5 random exercises
                const shuffled = data.results.sort(() => 0.5 - Math.random());
                const selectedExercises = shuffled.slice(0, 5);

                exercisesList.innerHTML = '';
                selectedExercises.forEach((exercise, index) => {
                    const li = document.createElement('li');
                    li.innerHTML = `<strong>${index + 1}. ${exercise.name}</strong>`;
                    if (exercise.description) {
                        const description = exercise.description.replace(/<[^>]*>/g, ''); // Remove HTML tags
                        li.innerHTML += `<br><em>${description.substring(0, 150)}...</em>`;
                    }
                    exercisesList.appendChild(li);
                });
            } else {
                exercisesList.innerHTML = '<li>No exercises found</li>';
            }
        } catch (error) {
            console.error('Error fetching exercises:', error);
            exercisesList.innerHTML = '<li>Error loading exercises. Please try again later.</li>';
        }
    }
}
