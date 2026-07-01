const Post = require("../models/Post")
const CreatePost = async(req,res)=>{

try{

const {title , content} = req.body;

if(!title || !content){

return res.status(400).json({


success:false,
message:"Both title content are required "

})


}

const post = await Post.create({title,content,user:req.user._id})
res.status(201).json({


success:true,
message:"post send"


})



}

catch(err){

console.log("unable to Add post",err);
res.status(500).json({


success:false,
message:"creste post err",
error:err.message

});


}

};


const getAllPost = async(req,res) =>{


try{

const post = await Post.find();

res.status(201).json({


success:true,
message:"all post",
total:post.length,
post



})



}
catch(err){

console.log("unable to Add post",err);
res.status(500).json({


success:false,
message:"unable to fetch posta",
error:err.message

})



}

};


const getMyPost = async(req,res)=>{

try{

const post = await Post.find({ user:req.user._id});
res.status(201).json({
success:true,
message:"your post",
post

});




}

catch(err){

console.log("unable to get your post",err);
res.status(500).json({

success:false,
message:"unable to get your post"

});


}

};


const updatePost = async(req,res) => {

try{

const {id} = req.params;
const post = await post.findById(id);

if(!post){

return res.status(401).json({

success:false,
message:"post not found to update"

});


}

if(post.user.tostring() !== req.user._id.tostring()){

return res.status(203).json({

    success:false,
message:"you can only update your own post"

})


}

post.title =req.body.title || post.title;
post.content= req.body.content || post.content;
await post.save();


res.status(201).json({

success:true,
message:"deleted succesfullu"


})




}

catch(err){

console.log("unable to update post",err);
res.status(500).json({

sucess:false,
message:"unable to update post",


});


}

};



const deletePost = async(req,res) => {

try{

const {id} = req.params;
const post = await Post.findById(id);

if(!post){

return res.status(401).json({

success:false,
message:"post deleted"

});


}

await post.deleteOne();

return res.status(203).json({

    success:false,
message:"you can only update your own post"

})




post.title =req.body.title || post.title;
post.content= req.body.content || post.content;
await post.save();


res.status(201).json({

success:true,
message:"deleted succesfullu"


})




}

catch(err){

console.log("unable to update post",err);
res.status(500).json({

sucess:false,
message:"unable to update post",


});


}

};

module.exports ={CreatePost, getAllPost,getMyPost, updatePost,deletePost}