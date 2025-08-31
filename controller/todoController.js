import Todo from "../model/Todo.js";

export const createTodo = async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Fields are required" });
  }

  try {
    const newTodo = new Todo({ title });
    await newTodo.save();
    res.status(200).json({ message: "Todo created successfully", data: newTodo });
  } catch (err) {
    res.status(500).json({ message: "Failed to create todo" });
  }
};

// get Todos
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: "Failed to get todos" });
  }
};

// get single todo
export const getTodo = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Id is required" });
  }

  try {
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ message: "No todo found" });
    }

    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// update todo
export const updateTodo = async (req, res) => {
  const { title} = req.body;
  const { id } = req.params;

  if (!title || !id) {
    return res.status(400).json({ message: "Fields are required" });
  }

  try {
    const todo = await Todo.findByIdAndUpdate(
      id,
      { title},
      { new: true }
    );
    res.status(200).json({ message: "Todo updated successfully", data: todo });
  } catch (err) {
    res.status(500).json({ message: "Failed to update todo" });
  }
};


// delete todo
export const deleteTodo = async(req,res) => {
    const {id} = req.params

    if(!id){
        return res.status(400).json({message: "Fields are required"})
    }

    try{
        const user = await Todo.findByIdAndDelete(id)
        if(!user){
            return res.status(404).json("No todo found")
        }
        res.status(200).json({message: "Todo deleted successfully"})
    }
    catch(err){
        res.status(500).json({ message: "Failed to delete todo" });
    }
}
