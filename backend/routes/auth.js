const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {
            if (err) return res.json({ status: "error", error: err });

            if (result.length === 0)
                return res.json({ status: "error", message: "Invalid credentials" });

            res.json({ status: "success", user: result[0] });
        }
    );
});

module.exports = router;