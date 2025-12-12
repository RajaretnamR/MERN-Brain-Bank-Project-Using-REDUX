import Thought from "../Models/Thought.js";


// 1st GET all thoughts
// @route  GET /api/thoughts
// @acess public

export const getThoughts = async (req, res) => {
  try {

    let query = {};

    if(req.query.search){
      query.$or = [
        // Condition -1 
        { title : {$regex: req.query.search , $options:"i"} },
        // Condition -2
        {content : {$regex: req.query.search , $options:"i"} },
      ]
    }

    if(req.query.category){
      query.category = req.query.category;
    }

    if(req.query.isFavorite){
      req.isFavorite = req.query.isFavorite ==="true";
    }

    if(req.query.tag){
      query.tags= {$in: [req.query.tag]};
    }

    // sort({createdAt:-1} : idhu enna pannanum na pudhusa add panura thoughts ah 1st la show panum time veychu Ascending order la :
     const thoughts = await Thought.find(query).sort({createdAt:-1});

    res.status(200).json({
      success: true,
      count: thoughts.length,
      data: thoughts,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server error`,
      error: error.message,
    });
  }
};

// 2nd CREATE new thoughts
// @route  post  /api/thoughts
// @acess public

export const createThoughts = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    //Validation :
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Please provide title and content",
      });
    }

    const thought = await Thought.create({
      title,
      content,
      category,
      tags,
    });

    res.status(201).json({
      success: true,
      data: thought,
    });
  } catch (error) {
   
    res.status(500).json({
      success: false,
      message: `Server error`,
      error: error.message,
    });
  }
};

// @desc Update thought
// @route POST /api/thoughts/:id
// @access Public

export const updateThought = async (req, res) => {
  try {
    const { title, content, category, tags, isFavorite } = req.body;

    let thought = await Thought.findById(req.params.id);

    //Validation :
    if (!thought) {
      res.status.json({
        success: false,
        message: "Thought not found",
      });
    }

    //Update field :
    thought = await Thought.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        category,
        tags,
        isFavorite,
      },
      {
        new: true, // idhu one time namma update pannadha refresh pani update panum document ah :
      }
    );

    res.status(200).json({
      success: true,
      data: thought,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server error`,
      error: error.message,
    });
  }
};

// @desc DELETE thought
// @route DELETE /api/thoughts/:id
// @access Public

export const deleteThought = async (req, res) => {
  try {
    const thought = await Thought.findById(req.params.id);

    if (!thought) {
      res.status(404).json({
        success: false,
        message: "Thought not found bro...",
      });
    }

    //Delete

    await thought.deleteOne();

    res.status(200).json({
      success: true,
      message: "Thought deleted successfully",
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Server Error`,
      error: error.message,
    });
  }
};

// @desc Toogle favorite status
// @route PATCH /api/thoughts/:id/favorite
// @access Public

export const toggleFavorite = async(req, res) => {

  try{

    const thought = await Thought.findById(req.params.id);

    if(!thought){
      return res.status(404).json({
        success:false,
        message:"Thought not found"
      });
    }

    // Toggle the Favourite status :

    thought.isFavorite = !thought.isFavorite;
    await thought.save();

    res.status(200).json({
      success:true,
      data:thought
    });

  
  }catch(error){
    res.status(500).json({
      success:false,
      message:`Server error`,
      error:error.message
    });
  }



}

// @desc Toogle favorite status
// @route PATCH /api/thoughts/:id/favorite
// @access Public

export const getFavorite = async(req, res) => {

  try{

    const thought = await Thought.find( {isFavorite:true} ).sort( {createdAt:-1} );

    //Toggle the favourite status :

    res.status(200).json({
      success:true,
      count:thought.length,
      data:thought

    });

  }catch(error){

    res.status(500).json({
      success:false,
      message:`Server error`,
      error:error.message
    })
    
  }
}

// @desc Get thought statistics
// @route Get /api/thoughts/stats/summary
// @access Private

export const getStats = async(req, res) => {

    try{

        const totalThoughts = await Thought.countDocuments();
        const favoriteCount = await Thought.countDocuments({ isFavorite:true });

        // Count by category
        const categoryStats = await Thought.aggregate([
            {
                $group:{
                    _id:"$category",
                    count:{$sum:1}
                }
            },
            {
                $sort:{count:-1}
            }
        ]);

        // Get all unique tags
        const allTags = await Thought.distinct("tags");

        res.status(200).json({
            success:true,
            data:{
                totalThoughts,
                favoriteCount,
                categoryBreakdown:categoryStats,
                totalCategories:categoryStats.length,
                allTags:allTags,
                totalTags:allTags.length
            }
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:"Server Error",
            error:error.message,
        })
    }

}




