const express=require("express");
const {home,student_new_record,add_new_record,edit_student_record,update_student,delete_student} =require( "../controllers/home.js");
const route=express.Router();

route.get('/',home)
route.get('/new_student',student_new_record)
route.post('/new_record',add_new_record);
route.get('/edit/:id',edit_student_record);
route.post('/update_student/:id',update_student);
route.post('/delete/:id',delete_student)

module.exports=route;