export const getAlbums = async (genre) => {
    const query = genre ? `?genre=${encodeURIComponent(genre)}` : '';
    const response = await fetch(
        `http://localhost:8080/api/albums${query}`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const getAlbum = async (id) => {
    const response = await fetch(
        `http://localhost:8080/api/albums/${id}`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const addAlbum = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/albums`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const deleteAlbum = async (id) => {
    const res = fetch(
        `http://localhost:8080/api/albums/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updateAlbum = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/albums/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};
