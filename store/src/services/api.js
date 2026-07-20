const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Helper genérico para peticiones HTTP
 */
async function fetchAPI(endpoint, options = {}) {
    const token = localStorage.getItem('hs_token');
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Error en la petición');
        }
        return data;
    } catch (error) {
        console.warn(`[API Error] ${endpoint}:`, error.message);
        throw error;
    }
}

// Auth API
export async function loginUser(email, password) {
    const data = await fetchAPI('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    if (data.token) {
        localStorage.setItem('hs_token', data.token);
        localStorage.setItem('hs_user', JSON.stringify(data.user));
    }
    return data;
}

export async function registerUser(fullName, email, password) {
    const data = await fetchAPI('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ fullName, email, password })
    });
    if (data.token) {
        localStorage.setItem('hs_token', data.token);
        localStorage.setItem('hs_user', JSON.stringify(data.user));
    }
    return data;
}

export function logoutUser() {
    localStorage.removeItem('hs_token');
    localStorage.removeItem('hs_user');
}

// Collections API
export async function getPublicCollectionsAPI() {
    return await fetchAPI('/collections');
}

export async function getAdminCollectionsAPI() {
    return await fetchAPI('/admin/collections');
}

export async function createCollectionAPI(collectionData) {
    return await fetchAPI('/admin/collections', {
        method: 'POST',
        body: JSON.stringify(collectionData)
    });
}

// Orders API
export async function createOrderAPI(orderData) {
    return await fetchAPI('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData)
    });
}

export async function getOrderTrackingAPI(orderId) {
    return await fetchAPI(`/orders/${orderId}`);
}
