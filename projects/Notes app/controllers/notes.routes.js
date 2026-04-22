const Note = require('../models/Note')

const router = require('express').Router()

//all notes

router.get('/',async (req,res) => {
    console.log('logged in users :' , req.session.user)

if (!req.session.user){
    return res.redirect('/auth/sign-in')
}

//user notes only 
const allNote = await Note.find({user:req.session.user._id})
//seen in screen 
res.render('notes/all-notes.routes.ejs',{allNotes: allNotes})

})

//new note 
router.get('/new',(req,res) => {
    
if (!req.session.user){
    return res.redirect('/auth/sign-in')
}
res.render('notes/create-note.ejs')
})

//create note
router.post('/',async(req,res) =>{
    try{
req.body.user =req.session.user._id

const createdNote =await Note.create(req.body)
res.redirect('/notes')
    }
    catch(err)
    {
        console.log(err)
    }
})

//show note
router.get('/:id',async (req,res)=>{
    const foundNote = await Note.findById(req.params.id)

res.render('notes/note-details.ejs',{note:foundNote})
})

//edit
router.post('/edit/:id',async (req,res)=>{
    const foundNote=await Note.findById(req.params.id)
    res.redirect('notes/edit-note.ejs',{note:foundNote})
})

//update 
router.post('/edit/:id',async (req,res)=>{
    await Note.findByIdAndUpdate(req.params.id,req.body)
    res.redirect('/notes')
})

//delete note 
router.post('/delete/:id',async (req,res)=>{
    const deletedNote = await Note.findByIdAndDelete(req.params.id)
    res.redirect('/notes')
})
module.exports=router 