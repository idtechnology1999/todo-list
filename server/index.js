const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
mongoose.connect("mongodb://localhost:27017/Idtech_db")
const todeModel = require("./model/todo")
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.get("/getData", (req, res)=>{
  todeModel.find()
  .then(getuserData => res.json({getuserData}))
  .catch(err => res.json(err))
})

app.put("/updatenow/:id", (req, res)=>{
  const {id} = req.params;
  todeModel.findByIdAndUpdate({_id:id}, {done: true})
  .then((response)=>res.json({status: `${response.task} was updated`}))
  .catch(()=>res.json({error: "error in the update"}))
})


app.post("/add", (req, res)=>{
    const {add}= req.body
    todeModel.create({
        task: add
    }).then((response)=> res.json(response))
    .catch(()=>res.json({status: "fail to insert, try again"}))
})

app.delete("/Delete/:id", (req,res)=>{
  const {id} = req.params;
 todeModel.findByIdAndDelete(id)
 .then(res.json({status: "deleted finally"})) 
 .catch(res.json({error: "error in the database"}))
})



app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
