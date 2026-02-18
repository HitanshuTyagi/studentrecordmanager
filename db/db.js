const mongoose=require("mongoose");

const connectDB=async(DATABASEURL)=>{
    try{
        const dbOption={
            dbName:"srm"
        }
        const response=await mongoose.connect(DATABASEURL,dbOption)
        if(response){
            console.log("connected");
        }
        else{
            console.log("not connected");
        }
    }
    catch(error){
        console.log(error.message);
    }
}

module.exports=connectDB;