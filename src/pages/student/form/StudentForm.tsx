import { useForm } from 'react-hook-form'
import type { Student } from '../student.interface'
import './StudentForm.css'
import { createStudent } from '../actions/create-student';

interface Props{
    onSuccess: () => void;

}

export const StudentForm = ({ onSuccess } : Props) => {

    const { register, handleSubmit, reset ,formState: { errors } } = useForm<Student>();

    const onSubmit = async (student: Student) => {
        
        await createStudent(student)

        reset()

        onSuccess()

    }


    return (
        <>
            <form className='form-container' onSubmit={handleSubmit(onSubmit)}>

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
                    <input id="age" {...register("age", { required: "La edad es obligatoria", valueAsNumber: true } )} />
                    {errors.age && <p style={{ color: 'red' }}>{errors.age.message}</p>}
                </div>

                <div>
                    <label>Ingrese el telefono</label>
                    <input id="phone" {...register("phone", { required: "El teléfono es obligatorio", valueAsNumber: true })} />
                    {errors.phone && <p style={{ color: 'red' }}>{errors.phone.message}</p>}
                </div>

                <div className='button-container'>

                    <button type='submit'>enviar</button>

                </div>

            </form>


        </>

    )
}
