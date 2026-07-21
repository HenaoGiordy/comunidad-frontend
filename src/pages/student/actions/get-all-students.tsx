import { supabaseBaseApi } from "../api/SupaBaseApi"
import type { Student } from "../student.interface";

export const getAllStudents = async () : Promise<Student[]> =>{
    
    const response = await supabaseBaseApi.get('/rest/v1/student');

    
    return response.data;
    
} 