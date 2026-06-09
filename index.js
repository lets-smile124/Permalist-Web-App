import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
// ❌ Remove these two lines:
// import dotenv from "dotenv";
// dotenv.config();

const app = express();
app.set("view engine", "ejs");
const port = 3000;

const db = new pg.Pool({
  user: "postgres",
  host: "localhost",
  database: "Permalist",
  password: "AnkitaSQL",  // keep your actual password here
  port: 5432,
});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Valid list names to prevent SQL injection via list param
const VALID_LISTS = ["Today", "This Month", "This Year"];

// ── GET / ──────────────────────────────────────────────────────────────────
app.get("/", async (req, res) => {
  try {
    const [today, thisMonth, thisYear] = await Promise.all([
      db.query("SELECT * FROM items WHERE list_name = $1 ORDER BY id ASC", ["Today"]),
      db.query("SELECT * FROM items WHERE list_name = $1 ORDER BY id ASC", ["This Month"]),
      db.query("SELECT * FROM items WHERE list_name = $1 ORDER BY id ASC", ["This Year"]),
    ]);

    res.render("index.ejs", {
      todayItems:     today.rows,
      thisMonthItems: thisMonth.rows,
      thisYearItems:  thisYear.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to load lists.");
  }
});

// ── POST /add ──────────────────────────────────────────────────────────────
app.post("/add", async (req, res) => {
  const item     = req.body.newItem?.trim();
  const listName = req.body.list;

  if (!item)                        return res.redirect("/");
  if (!VALID_LISTS.includes(listName)) return res.redirect("/");

  try {
    await db.query(
      "INSERT INTO items (title, list_name) VALUES ($1, $2)",
      [item, listName]
    );
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to add item.");
  }
});

// ── POST /edit ─────────────────────────────────────────────────────────────
app.post("/edit", async (req, res) => {
  const item = req.body.updatedItemTitle?.trim();
  const id   = req.body.updatedItemId;

  if (!item) return res.redirect("/");

  try {
    await db.query(
      "UPDATE items SET title = $1 WHERE id = $2",
      [item, id]
    );
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to update item.");
  }
});

// ── POST /delete ───────────────────────────────────────────────────────────
app.post("/delete", async (req, res) => {
  const id = req.body.deleteItemId;
  try {
    await db.query("DELETE FROM items WHERE id = $1", [id]);
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to delete item.");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});