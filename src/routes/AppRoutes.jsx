import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";

// Public Pages
import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";

// Layouts
import AdminLayout from "../components/Layout/AdminLayout";
import StudentLayout from "../components/Layout/StudentLayout";
import LecturerLayout from "../components/Layout/LecturerLayout";

// Admin Pages
import Dashboard from "../pages/Admin/Dashboard/Dashboard";
import StudentList from "../pages/Admin/UserManagement/StudentList";
import LecturerList from "../pages/Admin/UserManagement/LecturerList";
import DepartmentList from "../pages/Admin/UserManagement/DepartmentList";
import ViewDepartment from "../pages/Admin/UserManagement/ViewDepartment";
import SubjectList from "../pages/Admin/UserManagement/SubjectList";
import ClassList from "../pages/Admin/UserManagement/ClassList";
import ViewClass from "../pages/Admin/UserManagement/ViewClass";
import AdminMaterials from "../pages/Admin/AdminMaterials";

// Student Pages
import StudentDashboard from "../pages/Students/StudentDashboard";
import StudentClass from "../pages/Students/StudentClass";
import StudentViewClass from "../pages/Students/StudentViewClass";
import StudentMaterials from "../pages/Students/StudentMaterials";
import StudentAssignments from "../pages/Students/StudentAssignments";
import StudentSubmitAssignment from "../pages/Students/StudentSubmitAssignment";
import StudentEnrollCourse from "../pages/Students/StudentEnrollCourse";
import StudentSchedule from "../pages/Students/StudentSchedule";
import StudentAttendance from "../pages/Students/StudentAttendance";
import StudentProfile from "../pages/Students/StudentProfile";

// Lecturer/Instructor Pages
import LecturerDashboard from "../pages/Instructor/LecturerDashboard";
import LecturerClass from "../pages/Instructor/LecturerClass";
import LecturerMaterials from "../pages/Instructor/LecturerMaterials";
import LecturerAssignments from "../pages/Instructor/LecturerAssignments";
import LecturerCourseAssignments from "../pages/Instructor/LecturerCourseAssignments";
import LecturerSubmissions from "../pages/Instructor/LecturerSubmissions";
import LecturerGradeAssignment from "../pages/Instructor/LecturerGradeAssignment";
import LecturerViewClass from "../pages/Instructor/LecturerViewClass";
import LecturerSchedule from "../pages/Instructor/LecturerSchedule";
import LecturerAttendance from "../pages/Instructor/LecturerAttendance";
import LecturerProfile from "../pages/Instructor/LecturerProfile";

function AppRoutes() {
  return (
    <Routes>
      {/* ======================================================== */}
      {/* 1. PUBLIC ROUTES (Không cần đăng nhập)                  */}
      {/* ======================================================== */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* ======================================================== */}
      {/* 2. ADMIN SITE ROUTES (Chỉ dành cho ADMIN)               */}
      {/* ======================================================== */}
      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        {/* Chuyển hướng mặc định từ /admin -> /admin/dashboard */}
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="students" element={<StudentList />} />
        <Route path="teachers" element={<LecturerList />} />
        <Route path="departments" element={<DepartmentList />} />
        <Route path="departments/view/:id" element={<ViewDepartment />} />
        <Route path="subjects" element={<SubjectList />} />
        <Route path="classes" element={<ClassList />} />
        <Route path="classes/view/:id" element={<ViewClass />} />
        <Route path="materials" element={<AdminMaterials />} />
      </Route>

      {/* ======================================================== */}
      {/* 3. STUDENT SITE ROUTES (Chỉ dành cho STUDENT)           */}
      {/* ======================================================== */}
      <Route
        path="/student"
        element={
          <PrivateRoute allowedRoles={["STUDENT"]}>
            <StudentLayout />
          </PrivateRoute>
        }
      >
        {/* Chuyển hướng mặc định từ /student -> /student/dashboard */}
        <Route index element={<Navigate to="/student/dashboard" replace />} />
        
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="class" element={<StudentClass />} />
        <Route path="class/view/:id" element={<StudentViewClass />} />
        <Route path="materials" element={<StudentMaterials />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="assignments/enroll" element={<StudentEnrollCourse />} />
        <Route path="assignments/view/:id" element={<StudentSubmitAssignment />} />
        <Route path="schedule" element={<StudentSchedule />} />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="profile" element={<StudentProfile />} />
      </Route>

      {/* ======================================================== */}
      {/* 4. LECTURER SITE ROUTES (Chỉ dành cho LECTURER)         */}
      {/* ======================================================== */}
      <Route
        path="/lecturer"
        element={
          <PrivateRoute allowedRoles={["LECTURER"]}>
            <LecturerLayout />
          </PrivateRoute>
        }
      >
        {/* Chuyển hướng mặc định từ /lecturer -> /lecturer/dashboard */}
        <Route index element={<Navigate to="/lecturer/dashboard" replace />} />
        
        <Route path="dashboard" element={<LecturerDashboard />} />
        <Route path="class" element={<LecturerClass />} />
        <Route path="class/view/:id" element={<LecturerViewClass />} />
        <Route path="materials" element={<LecturerMaterials />} />
        <Route path="assignments" element={<LecturerAssignments />} />
        <Route path="assignments/course/:courseCode" element={<LecturerCourseAssignments />} />
        <Route path="assignments/submissions/:assignmentId" element={<LecturerSubmissions />} />
        <Route path="assignments/grade/:assignmentId/:studentId" element={<LecturerGradeAssignment />} />
        <Route path="schedule" element={<LecturerSchedule />} />
        <Route path="attendance" element={<LecturerAttendance />} />
        <Route path="profile" element={<LecturerProfile />} />
      </Route>

      {/* ======================================================== */}
      {/* 5. CATCH-ALL ROUTE (URL không hợp lệ -> về Home)        */}
      {/* ======================================================== */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
