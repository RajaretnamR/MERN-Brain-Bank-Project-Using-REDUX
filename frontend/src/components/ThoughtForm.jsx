import React, {  useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { createThought } from "@/redux/slices/thoughtSlice";  

const ThoughtForm = () => {

  const [open , setOpen] = useState(false);
  const [loading , setLoading] = useState(false);

  const [formData , setFormData] = useState({
    title:"",
    content:"",
    category:"",
    tags:""
  });

  const dispatch = useDispatch();

  const handleChange = (e) => {
    
    const {name, value} = e.target;

    //Namma  input la kudukura value ah formData la set pannurom
    setFormData((prev) => ({...prev, [name]:value}))
    

  }

  const handleCategoryChange = (value) => {
    setFormData((prev) => ({...prev , category:value}));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    //Validation :
    if(!formData.title.trim() || !formData.content.trim()){
    alert("Title and Content are required");
    return;
    
    }

    setLoading(true);
    try{

        // Convert tags string to array 

        const tagsArray = formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag !== "");

        const thoughtData = {
            title:formData.title,
            content:formData.content,
            category:formData.category,
            tags:tagsArray
        }

        
        // Dispatch
        await dispatch(createThought(thoughtData));

        // Reset Form and close doalog

        setFormData({
            title:"",
            content:"",
            category:"",
            tags:""
        });

        setOpen(false);
        

    }catch(err){
       console.log(err);
    }finally{
        setLoading(false);
    }

  }

  
  const categories = ["Idea", "Goal", "Quote", "Reminder", "Learning", "Random"];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size="lg">Add New Thought</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Thought </DialogTitle>
            <DialogDescription>
              Capture your ideas, goals, quotes, and reminders in one place.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              {/* Tittle */}
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Enter thought title...."
                  value={FormData.title}
                  onChange={handleChange}
                  maxLength={100}
                />
              </div>

              {/*Content*/}
              <div className="grid gap-2">
                <Label htmlFor="content">Content</Label>
                <Input
                  id="content"
                  name="content"
                  placeholder="Enter thought content...."
                  value={FormData.content}
                  onChange={handleChange}
                  maxLength={100}
                />
              </div>

              {/*Category*/}
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select value={FormData.category} onValueChange={handleCategoryChange}>
                  
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a Category" />
                  </SelectTrigger>

                  <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

               {/* { Tags } */}

              <div className="grid gap-2">
                
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input id="tags" 
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="Coding, Motivation, Javascript"/>

               
                <p className='text-xs text-muted-foreground'>Separated tags with commas</p>
              </div>


            </div>

          <DialogFooter>
            <DialogClose asChild>
                  <Button variant="outline" disabled={loading}>Cancel</Button>
            </DialogClose>
                  <Button type="submit">{loading ? "Creating..." : "Create thought"}</Button>
          </DialogFooter>
           </form>
        </DialogContent>
    </Dialog>
  )
}

export default ThoughtForm;
