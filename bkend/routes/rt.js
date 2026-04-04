let express=require("express")
const { login, reg, getuser, getusers } = require("../controllers/usercont")
let rt=new express.Router()
rt.post("/login",login)
rt.post("/reg",reg)
rt.get("/getuser/:uid",getuser)
rt.get("/getusers",getusers)
module.exports=rt