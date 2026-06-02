const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const MONGO_URI = "mongodb+srv://mohamedelsayed5897_db_user:F2F7udBeXTcU0rWa@todocluster.aabmhv9.mongodb.net/?appName=ToDocluster";

// دالة ذكية للاتصال: لو متصل بالفعل مش هتعمل اتصال جديد، لو مش متصل هتتصل وتستنى لينجح
const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  try {
    await mongoose.connect(MONGO_URI);
    console.log("DB Connected Successfully");
  } catch (err) {
    console.error("DB Connection Error:", err);
    throw err;
  }
};

const todoSchema = new mongoose.Schema({
  title: String,
});

const Todo = mongoose.model("Todo", todoSchema);

// GET
app.get("/todos", async (request, response) => {
  try {
    await connectDB(); // استدعاء دالة الاتصال والتأكد منها أولاً
    const todos = await Todo.find();
    response.json(todos);
  } catch (err) {
    response.status(500).json({ message: err.message });
  }
});

// Post
app.post("/todos", async (request, response) => {
  try {
    await connectDB(); // استدعاء دالة الاتصال والتأكد منها أولاً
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
    await connectDB(); // استدعاء دالة الاتصال والتأكد منها أولاً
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
    await connectDB(); // استدعاء دالة الاتصال والتأكد منها أولاً
    await Todo.findByIdAndDelete(request.params.id);
    response.json({ message: "Todo Deleted" });
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
});

// الـ listen دي بتشتغل محلياً فقط ومبتعطلش Vercel
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;