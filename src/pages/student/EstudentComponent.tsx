import { CustomTable } from "../../shared/components/table/CustomTable";
import type { TableColumn } from "../../shared/components/table/table.interface";
import type { Student } from "./student.interface";
import "./EstudentComponent.css"
import { StudentForm } from "./form/StudentForm";
import { useEffect, useState } from "react";
import { getAllStudents } from "./actions/get-all-students";
import { EditStudentModal } from "./modals/EditStudentModal";

const studentColumn: TableColumn<Student>[] = [
  {
    header: "Nombre",
    accessor: "name"
  },
  {
    header: "Correo",
    accessor: "email"
  },
  {
    header: "Edad",
    accessor: "age"
  },
  {
    header: "Teléfono",
    accessor: "phone"
  }
]

export function EstudentComponent() {

  const [students, setstudents] = useState<Student[]>([])

  const [studentToEdit, setStudentToEdit] = useState<Student | null>(null);

  const fetchStudents = async () => {
    try {
      const data = await getAllStudents();
      setstudents(data)
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, [])

  const handleEdit = (student: Student) => {
    setStudentToEdit(student);
  };

  return (
    <div className="container-student">

      <div className="table-container">

        <h2>Estudiantes</h2>

        <StudentForm onSuccess={fetchStudents} />

        <CustomTable
          columns={studentColumn}
          data={students}
          actions={(student) => (
            <button onClick={() => handleEdit(student)}>editar</button>
          )}
        />

        {studentToEdit && (
          <EditStudentModal
            student={studentToEdit}
            onSuccess={() => {
              setStudentToEdit(null);
              fetchStudents();
            }}
            onCancel={() => setStudentToEdit(null)}
          />
        )}

      </div>

    </div>

  )
}
