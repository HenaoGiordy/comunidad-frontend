import { CustomTable } from "../../shared/components/table/CustomTable";
import type { TableColumn } from "../../shared/components/table/table.interface";
import type { Student } from "./student.interface";

const students: Student[] = [{
    name: "Giordy",
    email: "giordy@gmail.com",
    age: 21
}]

const student : TableColumn<Student>[] = [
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

]

export function EstudentComponent()  {
  return (
    <div>
      <CustomTable columns={student} data={students} />
    </div>
    
  )
}
