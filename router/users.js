const express=require("express");
const router=express.Router();
const users=new Map();

router.post("/register",(req,res)=>{
 const {username,password}=req.body;
 if(!username||!password)return res.status(400).json({error:"Username and password are required"});
 if(users.has(username))return res.status(409).json({error:"User already exists"});
 users.set(username,{username,password}); res.status(201).json({message:"User registered successfully"});
});
router.post("/login",(req,res)=>{
 const {username,password}=req.body, user=users.get(username);
 if(!user||user.password!==password)return res.status(401).json({error:"Invalid username or password"});
 req.session.user=username; res.json({message:"Login successful",username});
});
router.put("/books/:isbn/review",(req,res)=>{
 if(!req.session.user)return res.status(401).json({error:"Please login first"});
 const {review}=req.body; if(!review)return res.status(400).json({error:"Review is required"});
 const b=require("../data/books.json").find(x=>String(x.isbn)===String(req.params.isbn));
 if(!b)return res.status(404).json({error:"Book not found"});
 b.reviews=b.reviews||{}; b.reviews[req.session.user]=review;
 res.json({message:"Review added/updated successfully",reviews:b.reviews});
});
router.delete("/books/:isbn/review",(req,res)=>{
 if(!req.session.user)return res.status(401).json({error:"Please login first"});
 const b=require("../data/books.json").find(x=>String(x.isbn)===String(req.params.isbn));
 if(!b)return res.status(404).json({error:"Book not found"});
 if(b.reviews)delete b.reviews[req.session.user];
 res.json({message:"Review deleted successfully"});
});
module.exports=router;