import Todo from "../model/Todo.js";


const getTodo = async (req, res) => {
    try {
        // res.send("Getting todo!")
        const todos = await Todo.find().sort({createdAt: -1});
        return res.status(200).json(todos)
    } catch (error) {
        console.log("Error in getTodo: ", error);
        return res.status(500).json({message: error})
    }
};

const addTodo = async (req, res) => {
    try {
        const {todo} = req.body;
        if(!todo){
            return res.status(400).json({message: "Todo is required"})
        }

        const newTodo = await Todo.create({
            todo: todo
        })

        return res.status(201).json({
            message: "New todo created successfully!",
            todo: newTodo
        })

    } catch (error) {
        console.log("Error in addTodo: ", error);
        return res.status(500).json({message: error})
    }
};

const delTodo = async (req, res) => {
    const todoId = req.params.id;

    const todo = await Todo.findById(todoId);
    if(!todo){
        return res.status(404).json({message: "Todo not found!!"})
    };

    await todo.deleteOne();

    return res.status(200).json({
        message: "Todo deleted successfully"
    })
}

export {getTodo, addTodo, delTodo};