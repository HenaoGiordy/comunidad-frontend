import { supabaseBaseApi } from "../api/SupaBaseApi";
import type { Student } from "../student.interface";

export const updateStudent = async (id: number, student: Omit<Student, 'id'>): Promise<Student> => {

    const response = await supabaseBaseApi.patch<Student[]>(
        '/rest/v1/student',
        student,
        {
            params: {
                id: `eq.${id}`
            },
            headers: {
                "Content-Type": "application/json",
                "Prefer": "return=representation"
            }
        }
    );
    return response.data[0];
}