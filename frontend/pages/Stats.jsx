import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getThoughtStats } from '.././src/redux/slices/thoughtSlice';
import { Badge } from '@/components/ui/badge';
import { Brain, Heart, FolderOpen, Tag, TrendingUp, Calendar } from 'lucide-react';
import { Loader2 } from 'lucide-react';

const Stats = () => {

  const dispatch = useDispatch();
  
  const { stats , loading} = useSelector((state) =>state.thoughts);

  useEffect(() => {
    dispatch(getThoughtStats())
  },[dispatch])

    if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

    if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No statistics available</p>
      </div>
    );
  }

    const statCards = [
    {
      title: 'Total Thoughts',
      value: stats.totalThoughts,
      icon: Brain,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Favorites',
      value: stats.favoriteCount,
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: FolderOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Total Tags',
      value: stats.totalTags,
      icon: Tag,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

    const getCategoryColor = (category) => {
    const colors = {
      Idea: 'bg-purple-100 text-purple-800 border-purple-200',
      Goal: 'bg-green-100 text-green-800 border-green-200',
      Quote: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      Reminder: 'bg-red-100 text-red-800 border-red-200',
      Learning: 'bg-blue-100 text-blue-800 border-blue-200',
      Random: 'bg-gray-100 text-gray-800 border-gray-200',
    };
    return colors[category] || colors.Random;
  };

  return (
        <div className="space-y-8">
          {/* Header */}
          <div>
              <h1 className="text-4xl font-bold">📊 Statistics</h1>
              <p className="text-muted-foreground mt-2">
                Overview of your thought collection
              </p>
          </div>

           {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    <div className={`${stat.bgColor} p-2 rounded-lg`}>
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stat.value}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Category Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          {stats.categoryBreakdown.length === 0 ? (
            <p className="text-muted-foreground">No categories yet</p>
          ) : (
            <div className="space-y-4">
              {stats.categoryBreakdown.map((category, index) => {
                const percentage = ((category.count / stats.totalThoughts) * 100).toFixed(1);
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge className={getCategoryColor(category._id)}>
                          {category._id}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {category.count} thoughts
                        </span>
                      </div>
                      <span className="text-sm font-medium">{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

       {/* All Tags */}
       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5" />
            All Tags ({stats.allTags.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {stats.allTags.length === 0 ? (
            <p className="text-muted-foreground">No tags yet</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {stats.allTags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Quick Facts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Favorite Rate</p>
              <p className="text-2xl font-bold">
                {stats.totalThoughts > 0
                  ? ((stats.favoriteCount / stats.totalThoughts) * 100).toFixed(1)
                  : 0}%
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Average Tags per Thought</p>
              <p className="text-2xl font-bold">
                {stats.totalThoughts > 0
                  ? (stats.totalTags / stats.totalThoughts).toFixed(1)
                  : 0}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Most Used Category</p>
              <p className="text-2xl font-bold">
                {stats.categoryBreakdown.length > 0
                  ? stats.categoryBreakdown[0]._id
                  : 'None'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Non-Favorite Thoughts</p>
              <p className="text-2xl font-bold">
                {stats.totalThoughts - stats.favoriteCount}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Stats