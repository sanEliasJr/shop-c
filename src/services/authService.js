import { httpClient } from "./httpClient"

let mockUser  = [
    {
        id: 1,
        email: 'elias.teste@teste.com',
        password: '123456'
    },
    {
        id: 2,
        email: 'maria.teste.com',
        password: '123456'
    }
]


export const login = async (crendentials) => {
    const isApi = false;

    const mockCredentials = {
        email: 'elias@teste.com',
        password: '123456'
    }

    const response = isApi ? httpClient('/auth/login', {
        method: 'POST',
        body: JSON.stringify(crendentials)
    }) :  mockCredentials

    if(crendentials.email === mockCredentials.email){
        if(crendentials.password === mockCredentials.password){
            localStorage.setItem('token', 'tokenldkjadkjaskdjsakjkl')
        }
    }

    return '';
}

export const authService = {
    login: async (crendentials) => {
        return login(crendentials);
    },

    logout: () => {
        localStorage.removeItem('token');
    },

    register : async (crendentials) => {
        mockUser.push({
            id: mockUser.length + 1,
            ...crendentials
        })

        return true;
    },
}
