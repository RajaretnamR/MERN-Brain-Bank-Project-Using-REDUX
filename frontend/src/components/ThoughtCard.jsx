import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"
import { Heart, Trash2, Edit, Calendar } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { removeThought, toggleThoughtFavorite } from '../redux/slices/thoughtSlice';
import EditThoughtDialog from './EditThoughtDialog';

const ThoughtCard = ({thought}) => {


    const [isDeleting, setIsDeleting] = useState(false);
    const [editOpen , setEditOpen] = useState(false);
    
    const dispatch = useDispatch();


  const handleDelete = async () => {

    if(window.confirm("Are you sure you want to delete this thought?")){
        setIsDeleting(true);
        try{
            await dispatch(removeThought(thought._id))
        }catch(error){
            console.log(`Failed to delete`, error);
            setIsDeleting(false);
        }
    }

  }  

  const handleToggleFavorite = async () => {
     try{
        await dispatch(toggleThoughtFavorite(thought._id))
     }catch(error){
        console.log("Failed to toggle favorite");
     }
  }

  const getCategoryColor = (category) => {

    const colors = {
        Idea:"bg-purple-100 text-purple-800 border-purple-200",
        Goal:"bg-green-100 text-green-800 border-green-200",
        Quote:"bg-yellow-100 text-yellow-800 border-yellow-200",
        Reminder:"bg-red-100 text-red-800 border-red-200",
        Learning:"bg-blue-100 text-blue-800 border-blue-200",
        Random:"bg-gray-100 text-gray-800 border-gray-200",
    }

    return colors[category] || colors.Random;

  }  

  const formatDate = (dateString) => {

    const date = new Date(dateString);


    return date.toLocaleDateString("en-US", {
        month:"short",
        day:"numeric",
        year:"numeric"
    })

  }



  return (
    <Card className="mb-5 hover:shadow-lg">
        <CardHeader>
            <div className='flex items-center justify-between gap-2'>
                <CardTitle>{thought.title}</CardTitle>

                <Button variant="ghost" size="icon" onClick={handleToggleFavorite}>
                   <Heart className={`h-5 w-5${thought.isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`}/>
                </Button>
            </div>

            <div className='flex items-center gap-2 flex-wrap'>
                <Badge className={getCategoryColor(thought.category)}>
                    {thought.category}
                </Badge>

                {thought.isFavorite && (
                    <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200">
                        ⭐ Favorite 
                    </Badge>
                )}
            </div>
        </CardHeader>

        <CardContent>
            <p className='text-gray-800'>{thought.content}</p>

            {/* {thought.tags.map((tag, index) => {
                {thought.tags.map((tag, index) => {
                <Badge key={index} variant="secondary" className="text-xs">
                    #{tag}
                </Badge>
                })}
            })} */}

            {thought.tags && thought.tags.length > 0 && (
                <div className='flex gap-2 mt-4'>
                    {thought.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                            #{tag}
                        </Badge>
                   ))}
                </div>
            )}
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t pt-4">
            <div className='flex items-center text-sm gap-3'>
                <Calendar className='text-xs'/>
                {formatDate(thought.createdAt)}
            </div>

            <div className='flex items-center gap-2'>
                <Button variant="ghost" size="icon" onClick={() => setEditOpen(true)}>
                   <Edit/>
                </Button>

                <Button variant="ghost" size="icon" onClick={handleDelete} disabled={isDeleting}>
                   <Trash2 className='h-4 w-4 text-destructive'/>
                </Button>
            </div>
        </CardFooter>
           
           
        {/* Edit Dialog */}
            <EditThoughtDialog
            thought={thought}
            open={editOpen}
            onOpenChange={setEditOpen}
            />
    </Card>



  )
}

export default ThoughtCard