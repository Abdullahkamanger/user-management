// User Management App JavaScript

// DOM elements
const searchInput = document.getElementById('searchInput');
const addUserForm = document.getElementById('addUserForm');
const usersTable = document.getElementById('usersTable');
const usersTableBody = document.getElementById('usersTableBody');
const loadingSpinner = document.getElementById('loadingSpinner');
const editModal = document.getElementById('editModal');
const editUserForm = document.getElementById('editUserForm');
const editUserId = document.getElementById('editUserId');
const editFirstName = document.getElementById('editFirstName');
const editLastName = document.getElementById('editLastName');
const editEmail = document.getElementById('editEmail');
const editPhone = document.getElementById('editPhone');
const cancelEdit = document.getElementById('cancelEdit');
const messageDiv = document.getElementById('message');

// API base URL
const API_BASE = 'https://dummyjson.com';

// Show loading spinner
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    usersTable.classList.add('hidden');
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.classList.add('hidden');
    usersTable.classList.remove('hidden');
}

// Show message
function showMessage(text, type = 'success') {
    messageDiv.textContent = text;
    messageDiv.className = `mt-4 p-4 rounded-lg ${type}`;
    messageDiv.classList.remove('hidden');
    setTimeout(() => {
        messageDiv.classList.add('hidden');
    }, 3000);
}

// Fetch all users
async function fetchUsers(query = '') {
    try {
        showLoading();
        const url = query ? `${API_BASE}/users/search?q=${query}` : `${API_BASE}/users`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        displayUsers(data.users);
    } catch (error) {
        console.error('Error fetching users:', error);
        showMessage('Error loading users. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

// Display users in table
function displayUsers(users) {
    usersTableBody.innerHTML = '';
    users.forEach(user => {
        const row = document.createElement('tr');
        row.setAttribute('data-id', user.id);
        row.innerHTML = `
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${user.id}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${user.firstName}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${user.lastName}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${user.email}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${user.phone}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-indigo-600 hover:text-indigo-900 mr-2 edit-btn" data-id="${user.id}">Edit</button>
                <button class="text-red-600 hover:text-red-900 delete-btn" data-id="${user.id}">Delete</button>
            </td>
        `;
        usersTableBody.appendChild(row);
    });
}

// Add new user
async function addUser(userData) {
    try {
        const response = await fetch(`${API_BASE}/users/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) {
            throw new Error('Failed to add user');
        }
        const newUser = await response.json();
        // Add to table
        const row = document.createElement('tr');
        row.setAttribute('data-id', newUser.id);
        row.innerHTML = `
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${newUser.id}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${newUser.firstName}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${newUser.lastName}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${newUser.email}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${newUser.phone}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-indigo-600 hover:text-indigo-900 mr-2 edit-btn" data-id="${newUser.id}">Edit</button>
                <button class="text-red-600 hover:text-red-900 delete-btn" data-id="${newUser.id}">Delete</button>
            </td>
        `;
        usersTableBody.appendChild(row);
        showMessage('User added successfully!');
        addUserForm.reset();
    } catch (error) {
        console.error('Error adding user:', error);
        showMessage('Error adding user. Please try again.', 'error');
    }
}

// Update user
async function updateUser(id, userData) {
    try {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) {
            throw new Error('Failed to update user');
        }
        const updatedUser = await response.json();
        // Update table row
        const row = usersTableBody.querySelector(`tr[data-id="${id}"]`);
        if (row) {
            row.innerHTML = `
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${updatedUser.id}</td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${updatedUser.firstName}</td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${updatedUser.lastName}</td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${updatedUser.email}</td>
                <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-900">${updatedUser.phone}</td>
                <td class="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    <button class="text-indigo-600 hover:text-indigo-900 mr-2 edit-btn" data-id="${updatedUser.id}">Edit</button>
                    <button class="text-red-600 hover:text-red-900 delete-btn" data-id="${updatedUser.id}">Delete</button>
                </td>
            `;
            row.setAttribute('data-id', updatedUser.id);
        }
        showMessage('User updated successfully!');
        editModal.classList.add('hidden');
    } catch (error) {
        console.error('Error updating user:', error);
        showMessage('Error updating user. Please try again.', 'error');
    }
}

// Delete user
async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }
    try {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Failed to delete user');
        }
        // Remove from table
        const row = usersTableBody.querySelector(`button[data-id="${id}"].delete-btn`).closest('tr');
        if (row) {
            row.remove();
        }
        showMessage('User deleted successfully!');
    } catch (error) {
        console.error('Error deleting user:', error);
        showMessage('Error deleting user. Please try again.', 'error');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    fetchUsers();
});

// Search input
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    fetchUsers(query);
});

// Add user form
addUserForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
    };
    addUser(userData);
});

// Edit button click
usersTableBody.addEventListener('click', (e) => {
    if (e.target.classList.contains('edit-btn')) {
        const id = e.target.dataset.id;
        // Find user data from table row
        const row = e.target.closest('tr');
        const cells = row.querySelectorAll('td');
        editUserId.value = id;
        editFirstName.value = cells[1].textContent;
        editLastName.value = cells[2].textContent;
        editEmail.value = cells[3].textContent;
        editPhone.value = cells[4].textContent;
        editModal.classList.remove('hidden');
    }
    if (e.target.classList.contains('delete-btn')) {
        const id = e.target.dataset.id;
        deleteUser(id);
    }
});

// Edit form submit
editUserForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = editUserId.value;
    const userData = {
        firstName: editFirstName.value,
        lastName: editLastName.value,
        email: editEmail.value,
        phone: editPhone.value,
    };
    updateUser(id, userData);
});

// Cancel edit
cancelEdit.addEventListener('click', () => {
    editModal.classList.add('hidden');
});