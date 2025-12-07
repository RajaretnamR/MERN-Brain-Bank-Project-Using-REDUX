import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { useDispatch } from 'react-redux';
import { updateExistingThought } from '../redux/slices/thoughtSlice';

const EditThoughtDialog = ({ thought , open , onOpenChange}) => {



    const dispatch = useDispatch();
    const [loading , setLoading] = useState(false);

      const categories = ["Idea", "Goal", "Quote", "Reminder", "Learning", "Random"];


      const [formData , setFormData] = useState({
            title:"",
            content:"",
            category:"Random",
            tags:""
      });

      useEffect(() => {

        if(thought){
            setFormData({
                title:thought.title,
                content:thought.content,
                category:thought.category,
                tags:thought.tags.join(", "),
            })
        }
      }, [thought]);


// “Dynamic-a ANY form field update panna use panrom; old data safe, new data correct-a update aga.”
      const handleChange = (e) => {
        const {name , value } = e.target;

        setFormData((prev) => ({...prev, [name]:value}))
      }


// indha Fucntion en thaniya create panirukena ?? bcz Category vandhu
// input field illa adhu oru dropdown so adhuku value iruku but name illa so only we created this function as seaparately
      const handleCategoryChange = (value) => {
        setFormData((prev) => ({...prev, category:value}))
      }


      const handleSubmit = async (e) => {
        e.preventDefault();


        //Validation poduree :
        if(!formData.title.trim() || !formData.content.trim()){
            alert("Plzz Fill in the title & content ");
            return;
        }

        setLoading(true);

        try{

            // convert tags String to Array :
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

            console.log(thought._id)
        
            // Dispatch panuree Backend la anupuradhuku :
            await dispatch(updateExistingThought({
                id:thought._id,
                thoughtData
            }));

              
          // Reset Form and close doalog
          onOpenChange(false);
        }catch(error){
            console.log(error)
        }finally{
            setLoading(false)
        }
      }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Thought</DialogTitle>
          <DialogDescription>
            Update your thought details below.
          </DialogDescription>
        </DialogHeader>


        <form onSubmit={handleSubmit}>
          <div className='grid gap-4 py-4'>

            { /*Title*/}

            <div className='grid gap-2'>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title"
                placeholder="Enter thought title..."
                maxLength={100}
                value={formData.title}
                onChange={handleChange} />
            </div>

            { /*Content*/}

            <div className='grid gap-2'>
              <Label htmlFor="content">Content</Label>
              <Input id="content" name="content"
                placeholder="what's on your mind?"
                maxLength={1000}
                value={formData.content}
                onChange={handleChange} />
            </div>

            { /*Category*/}

            <div className='grid gap-2'>
              <Label htmlFor="content">Category</Label>

              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category"/>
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

            <div className='grid gap-2'>
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input id="tags"
                name="tags"
                value={formData.tags}
                placeholder="Coding, Motivation, Javascript"
                onChange={handleChange} />

              <p className='text-xs text-muted-foreground'>Separated tags with commas</p>
            </div>

          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">{loading ? "Updating..." : "Update Thought"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditThoughtDialog