import { useForm } from "react-hook-form";
import { CustomModal } from "../../../shared/components/modal/CustomModal";
import type { Student } from "../student.interface";
import { updateStudent } from "../actions/update-student";


interface EditStudentModalProps {
    student: Student;
    onSuccess: () => void;
    onCancel: () => void;
}

export function EditStudentModal({ student, onSuccess, onCancel }: EditStudentModalProps) {
    

const { register, handleSubmit, formState: { errors } } = useForm<Student>({
        defaultValues: student
    });

    const onSubmit = async (formData: Student) => {
        try {
            await updateStudent(student.id!, formData);
            onSuccess();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        
        <CustomModal isOpen={true} onClose={onCancel} title={`Editando a ${student.name}`}>

            <form onSubmit={handleSubmit(onSubmit)} className="form-container">

                <div>
                    <label>Ingrese el nombre</label>
                    <input id="name" {...register("name", { required: "El nombre es obligatorio" })} />
                    {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
                </div>

                <div>
                    <label>Ingrese el email</label>
                    <input id="email" {...register("email", { required: "El correo es obligatorio" })} />
                    {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
                </div>

                <div>
                    <label>Ingrese la edad</label>
                    <input id="age" {...register("age", { required: "La edad es obligatoria", valueAsNumber: true })} />
                    {errors.age && <p style={{ color: 'red' }}>{errors.age.message}</p>}
                </div>

                <div>
                    <label>Ingrese el telefono</label>
                    <input id="phone" {...register("phone", { required: "El teléfono es obligatorio", valueAsNumber: true })} />
                    {errors.phone && <p style={{ color: 'red' }}>{errors.phone.message}</p>}
                </div>

                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={onCancel}>Cancelar</button>
                    <button type="submit">Guardar cambios</button>
                </div>
            </form>
        </CustomModal>
    );
}
