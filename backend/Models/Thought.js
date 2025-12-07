
import mongoose from "mongoose";

const thoughtSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            require: [true, "Plzzz add a title bro"],
            trim:true,
            maxlength:[100 , "Title cannot be more than 100 Characters"]
        },

        content:{
            type:String,
            required:[true , "plz add context"],
            trim:true,
            maxlength:[1000, "Content cannot be more than 1000 characters" ]
        },
        category:{
            type:String,
            required: [true, "Please select a category"],
            //Enum apd na " Enna types of Category nu decide panuradhu " :
            enum:["Idea", "Goal", "Quote", "Reminder", "Learning", "Random"],
            default:"Random"
        },
        tags:{
            type:[String],
            default:[]
        },
        isFavorite: {
            type:Boolean,
            default:false
        }

    },
    //TimeStamp ah mattum andha object ah thandi veyliya dhan podanum BCZ adhu inbuild properties meyla irukadhu nammaloda own object so adha :
    {
        timestamps:true
    }
);

 const Thought = mongoose.model("Thoughts" , thoughtSchema);


export default Thought;

