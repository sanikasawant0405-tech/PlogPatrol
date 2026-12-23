const express = require('express');
const connection = require("./config/db");
const session = require('express-session');
const path = require('path');
const helmet = require('helmet');

const app = express();

/* -------------------- MIDDLEWARE -------------------- */

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    secret: "1234",
    resave: false,
    saveUninitialized: true
}));

// Optional: Helmet for basic security
app.use(helmet());

app.set("view engine", "ejs");
app.set("views", "./views");

/* -------------------- HOME -------------------- */

app.get("/", (req, res) => {
    res.redirect("/Loader.html");
});

/* =========================================================
   ================= USER SECTION ==========================
   ========================================================= */

/* -------- USER REGISTRATION -------- */
app.post("/UserRegistration", (req, res) => {
    const { username, password, securityQuestion, Answer } = req.body;
    const sql = "INSERT INTO userlogin(u_uid, u_password, u_securityque, u_securityans) VALUES (?, ?, ?, ?)";
    connection.query(sql, [username, password, securityQuestion, Answer], (err) => {
        if (err) {
            console.log("Registration Error:", err);
            return res.status(500).send("Server Error");
        }
        res.redirect("/UserLogin.html");
    });
});

/* -------- USER LOGIN -------- */
app.post("/UserLogin", (req, res) => {
    const { username, password } = req.body;
    connection.query("SELECT * FROM userlogin WHERE u_uid = ?", [username], (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        if (rows.length === 0) return res.status(401).json({ message: "Invalid credentials" });

        const user = rows[0];
        if (password === user.u_password) {
            req.session.user = user.u_uid;
            if (user.has_personal_info) res.redirect("/display");
            else res.redirect("/PersonalInfo.html");
        } else {
            res.status(401).json({ message: "Invalid credentials" });
        }
    });
});

/* -------- DISPLAY EVENTS -------- */
app.get("/display", (req, res) => {
    connection.query("SELECT * FROM eventschedule", (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.render("UserEvents.ejs", { rows });
    });
});

/* -------- SUBMIT PERSONAL INFO -------- */
app.post("/submitPersonalInfo", (req, res) => {
    if (!req.session.user) return res.status(400).send("User not logged in");

    const { u_name, u_age, u_mobno, u_address, u_mailid, u_gender, u_dob } = req.body;
    const sql = `
        UPDATE userlogin 
        SET u_name=?, u_age=?, u_mobno=?, u_address=?, u_mailid=?, u_gender=?, u_dob=?, has_personal_info=TRUE
        WHERE u_uid=?`;
    connection.query(sql,
        [u_name, u_age, u_mobno, u_address, u_mailid, u_gender, u_dob, req.session.user],
        (err) => {
            if (err) return res.status(500).send("Server Error");
            res.redirect("/display");
        }
    );
});

/* -------- SEARCH EVENTS -------- */
app.get("/searchEvents", (req, res) => {
    const search = `%${req.query.query}%`;
    const sql = `SELECT * FROM eventschedule WHERE e_name LIKE ? OR e_desc LIKE ?`;
    connection.query(sql, [search, search], (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows);
    });
});

/* -------- FILTER EVENTS -------- */
app.get("/filterEvents", (req, res) => {
    const title = req.query.title ? `%${req.query.title}%` : "%";
    const location = req.query.location ? `%${req.query.location}%` : "%";
    const date = req.query.date;

    let sql = "SELECT * FROM eventschedule WHERE e_name LIKE ? AND e_loc LIKE ?";
    let params = [title, location];
    if (date) {
        sql += " AND e_date = ?";
        params.push(date);
    }

    connection.query(sql, params, (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows);
    });
});

/* -------- JOIN EVENT -------- */
app.get("/joinEvent", (req, res) => {
    const eventId = req.query.eid;
    const user = req.session.user;
    if (!user) return res.status(400).send("Login required");

    const sql = "INSERT INTO userevents(e_eno, u_uname) VALUES (?, ?)";
    connection.query(sql, [eventId, user], (err) => {
        if (err) return res.status(500).send("Join Failed");
        res.redirect("/display");
    });
});

/* -------- UPDATE USER FUNCTIONALITY -------- */
// GET: render form with current user info
app.get("/editUserForm", (req, res) => {
    if (!req.session.user) return res.redirect("/UserLogin.html");
    const sql = "SELECT * FROM userlogin WHERE u_uid=?";
    connection.query(sql, [req.session.user], (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        if (rows.length === 0) return res.status(404).send("User not found");
        const user = rows[0];
        res.render("editUserForm", { user });
    });
});

// POST: update user info in DB
app.post("/editUser", (req, res) => {
    if (!req.session.user) return res.status(401).send("Login required");

    const { u_name, u_age, u_mobno, u_address, u_mailid, u_gender, u_dob } = req.body;
    const sql = `
        UPDATE userlogin
        SET u_name=?, u_age=?, u_mobno=?, u_address=?, u_mailid=?, u_gender=?, u_dob=?
        WHERE u_uid=?`;
    connection.query(sql, [u_name, u_age, u_mobno, u_address, u_mailid, u_gender, u_dob, req.session.user], (err) => {
        if (err) return res.status(500).send("Server Error");
        res.redirect("/display");
    });
});

/* =========================================================
   ================= DONOR SECTION ==========================
   ========================================================= */

app.post("/DonorRegistration", (req, res) => {
    const { d_userid, d_password, d_securityques, d_securityans } = req.body;
    const sql = `INSERT INTO donorlogin(d_userid, d_password, d_securityques, d_securityans) VALUES (?, ?, ?, ?)`;
    connection.query(sql, [d_userid, d_password, d_securityques, d_securityans], (err) => {
        if (err) return res.status(500).send("Server Error");
        res.redirect("/DonorLogin.html");
    });
});

app.post("/DonorLogin", (req, res) => {
    const { d_userid, d_password } = req.body;
    connection.query("SELECT * FROM donorlogin WHERE d_userid=?", [d_userid], (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        if (rows.length === 0) return res.status(401).send("Invalid credentials");

        const donor = rows[0];
        if (d_password === donor.d_password) {
            req.session.donor = donor.d_userid;
            if (donor.has_personal_info) res.redirect("/DonorMain.html");
            else res.redirect("/DonorInfo.html");
        } else {
            res.status(401).send("Invalid credentials");
        }
    });
});

app.post("/donorPersonalInfo", (req, res) => {
    if (!req.session.donor) return res.status(400).send("Login required");

    const { d_name, d_age, d_mobno, d_mailid, d_gender, d_dob } = req.body;
    const sql = `
        UPDATE donorlogin 
        SET d_name=?, d_age=?, d_mobno=?, d_mailid=?, d_gender=?, d_dob=?, has_personal_info=TRUE
        WHERE d_userid=?`;
    connection.query(sql, [d_name, d_age, d_mobno, d_mailid, d_gender, d_dob, req.session.donor], (err) => {
        if (err) return res.status(500).send("Server Error");
        res.redirect("/DonorMain.html");
    });
});

/* =========================================================
   ================= ADMIN SECTION ==========================
   ========================================================= */

app.get("/EventDetails", (req, res) => {
    const sql = `
        SELECT ue.e_eno, u.u_name, u.u_mobno, e.e_name, e.e_date, e.e_day, e.e_time, e.e_loc, e.e_desc
        FROM userevents ue
        JOIN userlogin u ON ue.u_uname = u.u_uid
        JOIN eventschedule e ON ue.e_eno = e.e_srno`;
    connection.query(sql, (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows);
    });
});

app.get("/PloggerDetails", (req, res) => {
    connection.query("SELECT * FROM userlogin", (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows);
    });
});

app.get("/DonorDetails", (req, res) => {
    connection.query("SELECT * FROM donorlogin", (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows);
    });
});

app.get("/getCounts", (req, res) => {
    const sql = `
        SELECT 
            (SELECT COUNT(*) FROM userlogin) AS userCount,
            (SELECT COUNT(*) FROM donorlogin) AS donorCount,
            (SELECT COUNT(*) FROM eventschedule) AS eventCount`;
    connection.query(sql, (err, rows) => {
        if (err) return res.status(500).send("Server Error");
        res.json(rows[0]);
    });
});

app.delete("/deleteEvent/:id", (req, res) => {
    connection.query("DELETE FROM eventschedule WHERE e_srno=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).send("Server Error");
        if (result.affectedRows === 0) return res.status(404).send("Event not found");
        res.send("Event deleted successfully");
    });
});

/* -------- CREATE EVENT -------- */
app.post("/CreateEvent", (req, res) => {
    const { e_name, e_date, e_day, e_time, e_loc, e_desc } = req.body;
    const sql = `INSERT INTO eventschedule(e_name, e_date, e_day, e_time, e_loc, e_desc) VALUES (?, ?, ?, ?, ?, ?)`;
    connection.query(sql, [e_name, e_date, e_day, e_time, e_loc, e_desc], (err) => {
        if (err) return res.status(500).send("Server Error");
        res.send("Event added successfully");
    });
});

/* -------------------- SERVER -------------------- */
app.listen(3456, () => {
    console.log("Server running on http://localhost:3456");
});