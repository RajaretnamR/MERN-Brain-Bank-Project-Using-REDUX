import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getThoughts, setFilters,clearFilters } from "@/redux/slices/thoughtSlice";
import ThoughtCard from "@/components/ThoughtCard";
import ThoughtForm from "@/components/ThoughtForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X, Loader2 } from "lucide-react";

// useDispatch : Redux la irunthu actions ah dispatch panna use pannurom
// useSelector : Redux la irunthu state data ah access panna use pannurom

const categories = ["All","Idea", "Goal", "Quote", "Reminder", "Learning", "Random"];


const Home = () => {
  // useDispatch ah initialize pannanum
  const dispatch = useDispatch();

  const { thoughts, loading, filters } = useSelector((state) => state.thoughts);

  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTags , setSelectedTags] = useState("");


// useEffect ah epavum TOP la dha veykanum bcz Website open aanona 1st adha RUN aagum adha :  
  useEffect(() => {
    dispatch(getThoughts());
    // console.log(thoughts);
  }, [dispatch]);

  
  
  // Get unique Tags from all thoughts :
  const getAllTags = () => {

    //Set na duplicate remove panna help pannum.
    const tagsSet = new Set();

    thoughts.forEach((thought) => {
      thought.tags.forEach((tag) => tagsSet.add(tag));
    });

    //Convert Set → Array
    return Array.from(tagsSet).sort();
  };

  // console.log(getAllTags())

  //Handle Search :
  const handleSearch = () => {
    
    const params = {};

    if (searchInput.trim()) {
      params.search = searchInput.trim();
    }

    if (selectedCategory !== "All") {
      params.category = selectedCategory;
    }

    if(selectedTags){
      console.log(selectedTags)
    }

    dispatch(setFilters(params));
    dispatch(getThoughts(params));

    // console.log("HEllo guysss work agudhu da ...")


  };

  // Drop-down la category select panna udane React-ku “Oye category change aagiduchu da!” nu sollanum.
  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
  }

  const handleClearFilters = () => {
    setSearchInput("");
    setSelectedCategory("All");
    setSelectedTags("");
    dispatch(clearFilters());
    dispatch(getThoughts());
  }


    const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <div className="space-y-8 ">
      {/* Header */}

      <div className="flex justify-between items-center flex-wrap">
        <div>
          <h1 className="text-4xl font-bold">BrainBank</h1>
          <p>Your Personal thought repository</p>
        </div>

        {/* ThoughtForm */}
        <ThoughtForm />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4">
        <div className="flex-1 flex gap-2">
          <Input
            placeholder="Search Thoughts.."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1" />

          <Button onClick={handleSearch}>
            <Search className="h-4 w-4" />
            Search
          </Button>
        </div>

      <div className="flex gap-2">
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={handleCategoryChange} >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(searchInput || selectedCategory !== "All") && (
              <Button variant="outline" onClick={handleClearFilters} className="gap-2">
                <X className="h-4 w-4" />
                  Clear
              </Button>
            )}
          </div>
        </div>

      {/* Tag Filter */}

      {getAllTags().length > 0 && (

        <div className="flex items-center gap-2 flex-wrap">
            <span>Filter by tag: </span>
            {getAllTags().map((tag) => (
              <Button key={tag}
              variant={selectedTags === tag ? "default" : "outline"}
              onClick={() => {
                setSelectedTags(tag)

                const params ={};
                if(searchInput.trim()) params.search = searchInput.trim();

                if(selectedCategory !== "All") params.category = selectedCategory
                params.tag = tag;

                dispatch(setFilters(params));
                dispatch(getThoughts(params))
              }}
              size={"sm"}
              >#{tag}
              </Button>
            ))}

        </div>
      )}


      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary"/>
            just Wait a min Guyss.....
        </div>
      )}

      {loading && thoughts.length=== 0 && (
         <div className="flex items-center justify-center py-12">
             <h2>No Thoughts yet Guys....</h2>
        </div>
      )}



      {!loading && thoughts.length > 0 && (
        <div>
          {thoughts.map((thought) => (
            <ThoughtCard key={thought._id} thought={thought} />
          ))}
        </div>
      )}

      {!loading && thoughts.length === 0 && (
        <p className="text-center text-gray-500 text-xl mt-10">
          No thoughts found. Try searching something else!
        </p>
      )}
    </div>
  );
};

export default Home;
