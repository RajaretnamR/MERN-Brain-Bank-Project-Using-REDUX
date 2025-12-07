import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getFavoriteThoughts } from '../src/redux/slices/thoughtSlice'
import ThoughtCard from '.././src/components/ThoughtCard'
import { Loader2 } from 'lucide-react'


const Favorties = () => {


  const dispatch = useDispatch();

  const { thoughts , loading } = useSelector((state) => state.thoughts);

  console.log(thoughts);

    useEffect(() => {
    dispatch(getFavoriteThoughts());
  }, [dispatch])


  return (
    <div className='space-y-8'>
      {/* Header  */}
      <div>
            <h1 className="text-4xl font-bold">⭐ Favorite Thoughts</h1>
            <p className="text-muted-foreground mt-2">
              Your most important thoughts and ideas
            </p>
      </div>

      {/* Stats */}
      <div className="text-sm text-muted-foreground">
           Total: {thoughts.length} favorite thoughts
      </div>

      {/* Loading State */}
      {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
      )}

      {/* Empty State */}
      {!loading && thoughts.length === 0 && (
        <div className="text-center py-12">
            <div className="text-6xl mb-4">💫</div>
            <h3 className="text-xl font-semibold mb-2">No favorites yet Guys...</h3>
            <p className="text-muted-foreground">
              Click the heart icon on any thought to add it to your favorites!
            </p>
        </div>
      )}

      {/* Favorites Grid */}
      {!loading && thoughts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {thoughts.map((thought) => (
               <ThoughtCard key={thought._id} thought={thought}/>
              ))}
          </div>
      )}

    </div>
  )
}

export default Favorties