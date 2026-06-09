const db = require("../config/db");

exports.createTask = (req, res) => {

  const { title, description } = req.body;

  db.query(
    "INSERT INTO tasks(title,description,user_id) VALUES(?,?,?)",
    [
      title,
      description,
      req.user.id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Task created"
      });
    }
  );
};
exports.getTasks = (req, res) => {

  db.query(
    "SELECT * FROM tasks WHERE user_id=?",
    [req.user.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};
exports.getTaskById = (req, res) => {
  const taskId = req.params.id;

  db.query(
    "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
    [taskId, req.user.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }

      res.json(result[0]);
    }
  );
};
exports.updateTask = (req, res) => {
  const taskId = req.params.id;

  const {
    title,
    description,
    status
  } = req.body;

  db.query(
    `UPDATE tasks
     SET title = ?, description = ?, status = ?
     WHERE id = ? AND user_id = ?`,
    [
      title,
      description,
      status,
      taskId,
      req.user.id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }

      res.json({
        message: "Task updated successfully"
      });
    }
  );
};
exports.deleteTask = (req, res) => {
  const taskId = req.params.id;

  db.query(
    "DELETE FROM tasks WHERE id = ? AND user_id = ?",
    [taskId, req.user.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Task not found"
        });
      }

      res.json({
        message: "Task deleted successfully"
      });
    }
  );
};