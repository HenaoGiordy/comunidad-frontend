import axios from "axios";


export const supabaseBaseApi = axios.create({
    baseURL: import.meta.env.VITE_SUPABASE_BASE_URL,
    headers: {
        "apikey": import.meta.env.VITE_SUPABASE_API_KEY,
        "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_API_KEY}`,
        "Content-Type": "application/json"
    }
})