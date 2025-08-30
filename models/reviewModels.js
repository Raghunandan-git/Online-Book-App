import mongoose from "mongoose";

const reviewSchema = mongoose.Schema(
    {
        book:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Book',
            required:true
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true
        },
        comments:{
            type:String,
            trim:true,
            required:true
        },
        ratings:{
            type:Number,
            required:true,
            min:1,
            max:5
        }
    },
    {timestamps:true}
)

const Review = mongoose.model("Review",reviewSchema);

export default Review;