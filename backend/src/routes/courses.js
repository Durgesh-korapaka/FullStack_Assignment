const express = require("express");
const db = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware.js");


const router = express.Router();

/**
 * CREATE COURSE
 */
router.post("/", authMiddleware, (req, res) => {
  const { courseName, description, instructor } = req.body;

  if (!courseName || !instructor) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  db.run(
    "INSERT INTO courses (courseName, description, instructor) VALUES (?, ?, ?)",
    [courseName, description, instructor],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Failed to create course" });
      }
      res.status(201).json({
        message: "Course created successfully",
        courseId: this.lastID
      });
    }
  );
});

/**
 * GET ALL COURSES
 */
router.get("/", authMiddleware, (req, res) => {
  db.all("SELECT * FROM courses", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch courses" });
    }
    res.status(200).json(rows);
  });
});

/**
 * GET COURSE BY ID
 */
router.get("/:id", authMiddleware, (req, res) => {
  db.get(
    "SELECT * FROM courses WHERE id = ?",
    [req.params.id],
    (err, course) => {
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.status(200).json(course);
    }
  );
});

/**
 * UPDATE COURSE
 */
router.put("/:id", authMiddleware, (req, res) => {
  const { courseName, description, instructor } = req.body;

  db.run(
    "UPDATE courses SET courseName = ?, description = ?, instructor = ? WHERE id = ?",
    [courseName, description, instructor, req.params.id],
    function (err) {
      if (this.changes === 0) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.status(200).json({ message: "Course updated successfully" });
    }
  );
});

/**
 * DELETE COURSE
 */
router.delete("/:id", authMiddleware, (req, res) => {
  db.run(
    "DELETE FROM courses WHERE id = ?",
    [req.params.id],
    function () {
      if (this.changes === 0) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.status(200).json({ message: "Course deleted successfully" });
    }
  );
});

module.exports = router;
