const taskModel = require("../models/task")

const getTasks = async(req, res)=>{
  try{
    const tasks = await taskModel.find()
    res.status(200).send(tasks)
  }  catch(e){
    console.log(e)
    res.status(400).send("Unable to fetch task")
  }
}

const createTask = async(req, res)=>{

    const body = {
        task_id : req.body.task_id,
        task_name : req.body.task_name
    }
    try{
        await taskModel.insertOne(body);
        res.status(200).json(
            {
                message: "Task created successfully"
            }
        )
    }
    catch(e){
        console.log(e)
        res.status(400).json({message: "Unable to insert new task!"})
    }
}

const deleteTask = async(req, res) => {
    const id=req.params.id;

    try{
        await taskModel.findOneAndDelete({task_id: id});
        res.status(200).send("Task deleted successfully")

    }catch(e){
        console.log(e)
        res.status(400).send("Unable to delete the task!")
    }
}

module.exports = {createTask,getTasks,deleteTask};
