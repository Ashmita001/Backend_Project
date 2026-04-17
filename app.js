const express= require('express');
const app=express();
const path=require('path');
const userModel=require('./models/user.js')

app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));


app.get('/',(req,res)=>{
    res.render('index');
    // console.log(__dirname);
});

app.get('/read', async (req,res)=>{
    let users=await userModel.find()
    res.render('read',{users});//if it were allUsers as veriable then it would be {users:allUsers}
});

app.post('/create', async (req,res)=>{
    let {name,email,image}=req.body;
    let createduser= await userModel.create(
        {
            name,
            email,
            image
        }
    )

    // console.log(`thisi is req.body${req.body}`);
    // console.log(`thisi is req.body${JSON.stringify(req.body)}`);

    
    // console.log(`this is creaed user${createduser}`);
    // res.send(createduser);now we'll comment this and do redirect
    res.redirect('read');
})

app.get("/delete/:id", async (req,res)=>{
    let deletedUser=await userModel.findOneAndDelete({_id:req.params.id});
    res.redirect("/read");
});

//edit:1. to edit page 2. from edit page to read
app.get("/edit/:id", async(req,res)=>{
    let editedUser= await userModel.findOne({_id:req.params.id});
    res.render('edit',{user:editedUser});
})
app.post("/update/:id", async(req,res)=>{
    let {name,email,image}=req.body
    let editedUser= await userModel.findOneAndUpdate(
        {_id:req.params.id},
        {name,email,image},
        // {new:true}
        { returnDocument: 'after' }
    );
    res.redirect('/read')
})

// app.get()
// app.get('/')

app.listen(3000);