const express=require("express");
const axios=require("axios");
const books=require("../data/books.json");
const router=express.Router();

async function getBooksData(){
  if(process.env.BOOKS_API_URL){
    const response=await axios.get(process.env.BOOKS_API_URL);
    return response.data;
  }
  return Promise.resolve(books);
}

router.get("/books",async(req,res)=>{
  try{res.json(await getBooksData());}catch(e){res.status(500).json({error:"Unable to retrieve books"});}
});
router.get("/books/isbn/:isbn",async(req,res)=>{
  try{const data=await getBooksData(); const r=data.filter(b=>String(b.isbn)===String(req.params.isbn)); if(!r.length)return res.status(404).json({error:"Book not found"}); res.json(r);}
  catch(e){res.status(500).json({error:"Unable to retrieve books"});}
});
router.get("/books/author/:author",async(req,res)=>{
  try{const data=await getBooksData(); const q=req.params.author.toLowerCase(); const r=data.filter(b=>String(b.author||"").toLowerCase().includes(q)); if(!r.length)return res.status(404).json({error:"No books found for author"}); res.json(r);}
  catch(e){res.status(500).json({error:"Unable to retrieve books"});}
});
router.get("/books/title/:title",async(req,res)=>{
  try{const data=await getBooksData(); const q=req.params.title.toLowerCase(); const r=data.filter(b=>String(b.title||"").toLowerCase().includes(q)); if(!r.length)return res.status(404).json({error:"No books found for title"}); res.json(r);}
  catch(e){res.status(500).json({error:"Unable to retrieve books"});}
});
router.get("/books/:isbn/review",async(req,res)=>{
  try{const data=await getBooksData(); const b=data.find(x=>String(x.isbn)===String(req.params.isbn)); if(!b)return res.status(404).json({error:"Book not found"}); res.json(b.reviews||{});}
  catch(e){res.status(500).json({error:"Unable to retrieve reviews"});}
});
module.exports=router;