import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const [instructor, setInstructor] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Fetch courses on load
  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchCourses();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/courses",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setCourses(response.data);
    } catch (error) {
      alert("Failed to fetch courses");
    }
  };

  const addCourse = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/courses",
        { courseName, description, instructor },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Course added");
      setCourseName("");
      setDescription("");
      setInstructor("");
      fetchCourses();
    } catch (error) {
      alert("Failed to add course");
    }
  };

  const deleteCourse = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchCourses();
    } catch (error) {
      alert("Failed to delete course");
    }
  };

  return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">Courses</h2>

    <div className="card shadow mb-4">
      <div className="card-body">
        <h5>Add New Course</h5>

        <form onSubmit={addCourse}>
          <input
            className="form-control mb-2"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            required
          />

          <input
            className="form-control mb-2"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Instructor"
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
            required
          />

          <button className="btn btn-primary">
            Add Course
          </button>
        </form>
      </div>
    </div>

    <ul className="list-group">
      {courses.map((course) => (
        <li
          key={course.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <strong>{course.courseName}</strong>
            <br />
            <small>{course.instructor}</small>
          </div>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteCourse(course.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  </div>
);

}

export default Courses;
