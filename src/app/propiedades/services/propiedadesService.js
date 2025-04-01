const api = process.env.NEXT_PUBLIC_URL_API;

export const fetchPropiedades = async () => {
    const res = await fetch(`${api}/propiedades/listarPropiedades`); 
    const data = await res.json();
    return data;
    };

    
    