const API_URL = 'http://localhost:5500';

async function register(firstName, secondName, email, password, avatarUrl = '') {
    try {
        const response = await fetch(`${API_URL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                firstName,
                secondName,
                email,
                password,
                avatarUrl
            })
        });
        const data = await response.json();
        if (response.ok && data.token) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            return { success: true, data };
        } else {
            return { success: false, message: data.message };
        }
    } catch (err) {
        return { success: false, message: err.message };
    }
}

async function login(email, password) {
    try {
        const response = await fetch(`${API_URL}/users/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok && data.token) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));
            return { success: true, data };
        } else {
            return { success: false, message: data.message };
        }
    } catch (err) {
        return { success: false, message: err.message };
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '../home/home.html';
}

function isLoggedIn() {
    return localStorage.getItem('token') !== null;
}

function getToken() {
    return localStorage.getItem('token');
}

function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

async function createOrder(productIds) {
    try {
        const token = getToken();
        if (!token) {
            return { success: false, message: 'Not logged in' };
        }

        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ productIds })
        });
        const data = await response.json();
        if (response.ok) {
            return { success: true, data };
        } else {
            return { success: false, message: data.message };
        }
    } catch (err) {
        return { success: false, message: err.message };
    }
}

async function createReview(orderId, productId, rating, text) {
    try {
        const token = getToken();
        if (!token) {
            return { success: false, message: 'Not logged in' };
        }

        const response = await fetch(`${API_URL}/reviews`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ orderId, productId, rating, text })
        });
        const data = await response.json();
        if (response.ok) {
            return { success: true, data };
        } else {
            return { success: false, message: data.message };
        }
    } catch (err) {
        return { success: false, message: err.message };
    }
}
