const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

mongoose
  .connect(
    "mongodb+srv://mohamedelsayed5897_db_user:F2F7udBeXTcU0rWa@todocluster.aabmhv9.mongodb.net/?appName=ToDocluster",
  )
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

const todoSchema = new mongoose.Schema({
  title: String,
});

const Todo = mongoose.model("Todo", todoSchema);

// GET
app.get("/todos", async (request, response) => {
  try {
    const todos = await Todo.find();
    response.json(todos);
  } catch (err) {
    response.status(500).json({ message: err.message });
  }
});

// Post
app.post("/todos", async (request, response) => {
  try {
    const todo = await Todo.create({
      title: request.body.title,
    });
    response.status(200).json(todo);
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

// PUT
app.put("/todos/:id", async (request, response) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      request.params.id,
      { title: request.body.title },
      { new: true },
    );

    response.json(todo);
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

// DELETE
app.delete("/todos/:id", async (request, response) => {
  try {
    await Todo.findByIdAndDelete(request.params.id);
    response.json({ message: "Todo Deleted" });
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port 3000");
});

module.exports = app;
