'use strict';

// ========== Modern JavaScript Best Practices ==========

// 1. Gunakan const/let, hindari var
const API_URL = 'https://api.example.com/users';
let isLoading = false;
let errorMessage = '';

// 2. Arrow function untuk callback
const handleClick = () => {
    console.log('Button clicked');
};

// 3. Async/Await dengan try/catch
const fetchUsers = async () => {
    isLoading = true;
    errorMessage = '';
    
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Users:', data);
        return data;
        
    } catch (error) {
        errorMessage = `Failed to fetch users: ${error.message}`;
        console.error(errorMessage);
        return null;
        
    } finally {
        isLoading = false;
    }
};

// 4. Optional chaining (?.) dan Template literals
const displayUser = (user) => {
    const name = user?.nama ?? 'Unknown';
    const email = user?.kontak?.email ?? 'No email';
    const city = user?.alamat?.kota ?? 'Unknown city';
    
    const message = `User: ${name} | Email: ${email} | City: ${city}`;
    console.log(message);
};

// 5. Loading & Error state handling
const fetchAndDisplay = async () => {
    // Render loading state
    const container = document.getElementById('userContainer');
    container.innerHTML = '<p>Loading...</p>';
    
    const users = await fetchUsers();
    
    if (isLoading === false) {
        if (errorMessage) {
            // Handle error state
            container.innerHTML = `<p class="error">${errorMessage}</p>`;
        } else if (users) {
            // Handle success state
            const html = users.map(user => `
                <div class="user-card">
                    <h3>${user?.nama ?? 'Unknown'}</h3>
                    <p>Email: ${user?.kontak?.email ?? '-'}</p>
                    <p>City: ${user?.alamat?.kota ?? '-'}</p>
                </div>
            `).join('');
            container.innerHTML = html;
        } else {
            container.innerHTML = '<p>No data available</p>';
        }
    }
};

// 6. Fetch dengan timeout
const fetchWithTimeout = async (url, timeout = 5000) => {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);
        
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        return response.json();
        
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Request timeout');
        }
        throw error;
    }
};

// 7. Chaining multiple async operations
const getUsersWithPosts = async () => {
    try {
        const users = await fetchUsers();
        
        if (!users) return null;
        
        // Fetch posts untuk setiap user
        const usersWithPosts = await Promise.all(
            users.map(async (user) => {
                try {
                    const posts = await fetch(
                        `https://api.example.com/users/${user?.id}/posts`
                    ).then(res => res.json());
                    
                    return { ...user, posts };
                } catch {
                    return { ...user, posts: [] };
                }
            })
        );
        
        return usersWithPosts;
        
    } catch (error) {
        console.error(`Error: ${error.message}`);
        return null;
    }
};

// 8. Event listener dengan arrow function
const setupEventListeners = () => {
    const button = document.getElementById('fetchButton');
    
    button?.addEventListener('click', async () => {
        try {
            await fetchAndDisplay();
        } catch (error) {
            console.error(`Event handler error: ${error.message}`);
        }
    });
};

// 9. Debounce dengan arrow function
const debounce = (func, delay) => {
    let timeoutId;
    
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// 10. Search dengan debounce dan error handling
const searchUsers = debounce(async (query) => {
    try {
        isLoading = true;
        const response = await fetch(`${API_URL}?search=${encodeURIComponent(query)}`);
        const users = await response.json();
        console.log(`Search results for "${query}":`, users);
    } catch (error) {
        console.error(`Search error: ${error.message}`);
    } finally {
        isLoading = false;
    }
}, 500);

// Export untuk digunakan di modul lain
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        fetchUsers,
        fetchAndDisplay,
        fetchWithTimeout,
        getUsersWithPosts,
        setupEventListeners,
        debounce,
        searchUsers
    };
}
