import { supabaseBaseApi } from "../api/SupaBaseApi";
import type { Student } from "../student.interface";

export const createStudent = async (student : Student) : Promise<Student> => {

    const response = await supabaseBaseApi.post<Student[]>('/rest/v1/student', student,
        {
            headers: {
                "Content-Type": "application/json",
                "Prefer": "return=representation"
            }
        }
    );
    return response.data[0];
}