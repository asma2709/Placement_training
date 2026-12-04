import express from "express";
import cors from "cors";

const app = express();
const PORT = 5001;
const allowedStatuses = ["Pending", "Completed"];

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Learn React",
    status: "Pending",
    college: "Sri Eshwar"
  },
  {
    id: 2,
    title: "Learn Express",
    status: "Completed",
    college: "Sri Eshwar"
  },
  {
    id: 3,
    title: "Learn Java",
    status: "Completed",
    college: "Sri Eshwar"
  }
];
let nextTaskId = tasks.reduce((nextId, task) => Math.max(nextId, task.id + 1), 1);

function parseTaskId(req, res) {
  if (!/^\d+$/.test(req.params.id)) {
    res.status(400).json({ message: "Task ID must be a positive integer." });
    return null;
  }

  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    res.status(400).json({ message: "Task ID must be a positive integer." });
    return null;
  }

  return id;
}

function validateTaskInput(
  body,
  requireStatus = false,
  defaultCollege = "Sri Eshwar"
) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "A task object is required." };
  }

  if (typeof body.title !== "string" || !body.title.trim()) {
    return { error: "A valid task title is required." };
  }

  const status = body.status === undefined && !requireStatus
    ? "Pending"
    : body.status;
  if (!allowedStatuses.includes(status)) {
    return { error: "Status must be Pending or Completed." };
  }

  const college = body.college === undefined ? defaultCollege : body.college;
  if (typeof college !== "string" || !college.trim()) {
    return { error: "College must be a non-empty string." };
  }

  return {
    task: {
      title: body.title.trim(),
      status,
      college: college.trim()
    }
  };
}

app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const id = parseTaskId(req, res);
  if (id === null) return;

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  res.status(200).json(task);
});

app.post("/api/tasks", (req, res) => {
  const result = validateTaskInput(req.body);
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  const task = { id: nextTaskId++, ...result.task };
  tasks.push(task);

  res.status(201).json({
    message: "Task created successfully.",
    task
  });
});

app.put("/api/tasks/:id", (req, res) => {
  const id = parseTaskId(req, res);
  if (id === null) return;

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  const result = validateTaskInput(req.body, true, task.college);
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  Object.assign(task, result.task);
  res.status(200).json({
    message: "Task updated successfully.",
    task
  });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = parseTaskId(req, res);
  if (id === null) return;

  const taskIndex = tasks.findIndex((item) => item.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found." });
  }

  tasks.splice(taskIndex, 1);
  res.status(200).json({ message: "Task deleted successfully." });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


//---------------------------------------------DAY5--------------------------------------------

// import express from "express";
// import cors from "cors";

// const app = express();
// const PORT = 5001;

// //midleware to allow frontend requests 
// app.use(cors({
//   origin:"http://localhost:5173",
//   methods: ["GET","POST","PUT","DELETE"],
//   allowedHeaders: ["Content-Type"]
// }));


// // app.get("/", (req, res) => {
// //   res.send("Good Morning to everyone");
// // });

// // app.get("/student", (req, res)=> {
// //   res.json({
// //     id:101,
// //     name:"Asma",
// //     department:"CSE"
// //   });

// // });

// //Middleware to read JSON request bodies
// app.use(express.json());

// //temporary task data
// let tasks=[
//   {
//     id:1,
//     title:"Learn React",
//     status:"Pending",
//     college:"Sri Eshwar"
//   },
//   {
//     id:2,
//     title:"Learn Express",
//     status:"Completed",
//     college:"Sri Eshwar"
//   },
//   {
//     id:3,
//     title:"Learn Java",
//     status:"Completed",
//     college:"Sri Eshwar"
//   }
// ];

// // GET all tasks
// // app.get("/api/tasks",(req,res) =>{
// //   res.status(200).json(tasks);
// // });

// // GET one task
// // app.get("/api/tasks/:id",(req,res) => {
// //     const id=Number(req.params.id);
// //     const task=tasks.find(task=>task.id === id);

// //     if(!task){
// //       return res.status(404).json({
// //         message:'Task not found'
// //       });
// //     }

// //     res.status(200).json(task);
// // });


// //GET by id
// // app.get("/api/tasks", (req, res) => {
// //   res.status(200).json(tasks);
// // });

// // app.get("/api/tasks/:id", (req, res) => {
// //   const id = Number(req.params.id);
// //   const task = tasks.find((task) => task.id === id);

// //   if (!task) {
// //     return res.status(404).json({
// //       message: "Task not found"
// //     });
// //   }

// //   res.status(200).json(task);
// // });

// // //POST 
// // app.post("/api/tasks", (req,res) =>{
// //   const { id,title,status,college } = req.body;
// //   if(!title || typeof title !== "string" || !title.trim()){
// //     return res.status(400).json({
// //       message:"Valid task title is required"
// //     });
// //   }

// //   const newTask ={
// //     id:id,
// //     title:title.trim(),
// //     status:status||"Pending",
// //     college:college
// //   };

// //   tasks.push(newTask);
// //   res.status(201).json({
// //     message:"Task created successdully",
// //     task:newTask
// //   });
// // });


// //PUT 

// // app.put("/api/tasks/:id",(req,res)=>{
// //     const id=Number(req.params.id);
// //     const { title, status,college } = req.body || {};
// //     const task = tasks.find(task => task.id === id);

// //     if(!task){
// //         return res.status(404).json({
// //             message:"Task not found"
// //         });
// //     }

// //     if(
// //         typeof title !== "string" ||
// //         !title.trim() ||
// //         !["Pending", "Completed"].includes(status) ||
// //         (college !== undefined &&
// //           (typeof college !== "string" || !college.trim()))
// //     ){
// //         return res.status(400).json({
// //             message:"Valid title and status are required; college must be non-empty when provided"
// //         });
// //     }

// //     task.title=title.trim();
// //     task.status=status;
// //     if (college !== undefined) {
// //         task.college = college.trim();
// //     }
// //     res.status(200).json({
// //         message:"Task updated successfully",
// //         task
// //     });

// // });

// //delete

// app.delete("/api/tasks/:title",(req,res)=>{
// //    const id=Number(req.params.id);
//  const title=String(req.params.title);
//    const existingTask=tasks.find(task=>task.title===title);
//    if(!existingTask){
//     return res.status(404).json({
//         message:"task not found"
//     });
//    }
//    tasks=tasks.filter(task=>task.title !== title);
//    res.status(200).json({
//     message:"task deleted successfully"
//    });
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });
// give code for app .jsx based upon the above code