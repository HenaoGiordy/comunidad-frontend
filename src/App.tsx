import { Routes, Route, Navigate } from "react-router-dom"
import { Layout } from "./shared/components/layout/Layout"
import { EstudentComponent } from "./pages/student/EstudentComponent"
import { TeacherComponent } from "./pages/teacher/TeacherComponent"


function App() {

  return (
    <Routes>
      <Route path="/" element={<Layout title="Menú Principal" />}>
        <Route index element={<EstudentComponent />} />
        <Route path="student" element={<EstudentComponent />} />
        <Route path="teacher" element={<TeacherComponent />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
