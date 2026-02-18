const Student=require("../models/studentSchema")
const home=async(req,res)=>{
    const page=parseInt(req.query.page) || 1;
    const limit=5;
    try{
        const totalStudents=await Student.countDocuments();
        const totalPages=Math.ceil(totalStudents/limit);
        const records=await Student.find({}).skip((page-1)*limit).limit(limit).exec();
         res.render('index',{records,currentPage:page,totalPages});
    }
    catch(error){
        console.log(error.message);
    }
    
   
}

const student_new_record=async (req,res)=>{
    try{
       
        res.render('student_new_record');
    }
    catch(error){
        console.log(error.message);
    }
};


const add_new_record=async(req,res)=>{
    try{
        const record=await Student({
            name:req.body.name,
            email:req.body.email,
            city:req.body.city,
            contact:req.body.contact
        })
        if(record){
            await record.save();
            res.redirect('/')
        }
        else{
            res.redirect('/new_record')
        }
        res.redirect('/');
    }
    catch(error){
        console.log(error.message);
    }
}



const edit_student_record=async(req,res)=>{
    try{
        const record=await Student.findById(req.params.id);
        res.render('update_student',{record});
    }
    catch(e){
        console.log(e.message);
    }
} 

const update_student=async(req,res)=>{
     try{
        await Student.findByIdAndUpdate(req.params.id, req.body, {'new':true});
        res.redirect('/');
     }
     catch(e){
            Console.log(e.message);
     }
}

const delete_student=async(req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/');
}

module.exports= {home,student_new_record,add_new_record,edit_student_record,update_student,delete_student}