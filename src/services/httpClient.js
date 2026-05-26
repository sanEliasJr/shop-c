export const httpClient = async (
    endpoint, 
    options = {}) => {
    const baseUrl = 'http://localhost:3000';
    
    const defaultHeaders = {
        'Content-Type': 'application/json'
    }

    const token = localStorage.getItem('token');

    if(token){
        defaultHeaders.Authorization = `Bearer ${token}`;
    }

    const config  = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers
        }
    }

    try{
        const response = await fetch(
            `${baseUrl}${endpoint}`, 
            config); 
        
        if(!response.ok){
            let erroMessage = 'Erro na requisição';
            try{
                const erroData = await response.json();
                erroMessage = erroData.message || erroMessage
            } catch {}

            throw new Error(erroMessage);
        }

        if(response.status == 204) {
            return null;
        }
        
        return response.json();
    } catch (err) {
        console.log(err);

        throw err;
    }


}