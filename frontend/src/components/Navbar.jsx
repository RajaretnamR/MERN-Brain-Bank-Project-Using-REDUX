import { Link, useLocation, useNavigate} from "react-router-dom"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Brain, Heart, BarChart3, User, LogOut } from 'lucide-react';

const Navbar = () => {
  return (
    <div>
      <div className="container mx-auto px-4 ">
        <div className="flex items-center flex-wrap  justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center justify-between space-x-2">
            <Brain className="h-8 w-8 text-primary"/>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              BrainBank
            </span>
          </Link>

          {/* Nav */}

          <div className="flex gap-5">
            <Link to="/">
             <Button>
              <Brain/>
              Thoughts
             </Button>
            </Link>

            <Link to="/Favorites">
             <Button>
              <Heart/>
              Favorites
             </Button>
            </Link>

            <Link to="stats">
             <Button>
              <BarChart3/>
              Stats
             </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar