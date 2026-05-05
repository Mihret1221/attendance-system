const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/mark", (req, res) => {
    const { user_id, class_id, status } = req.body;

    db.query(
        "INSERT INTO attendance (user_id, class_id, date, status) VALUES (?, ?, CURDATE(), ?)",
        [user_id, class_id, status],
        (err) => {
            if (err) return res.json({ status: "error" });
            res.json({ status: "success" });
        }
    );
});

router.get("/report/:class_id", (req, res) => {
    const class_id = req.params.class_id;

    db.query(
        `SELECT users.name, attendance.status, attendance.date, attendance.time_in
         FROM attendance 
         JOIN users ON attendance.user_id = users.user_id 
         WHERE class_id=?`,
        [class_id],
        (err, result) => {
            if (err) return res.json({ status: "error" });
            res.json(result);
        }
    );
});

module.exports = router;