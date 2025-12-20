import { Button } from "@/components/ui/button";
import { Calendar, List, Grid, LogOut, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  view: "month" | "week" | "day";
  setView: (view: "month" | "week" | "day") => void;
}

export function Header({ view, setView }: HeaderProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <header className="bg-white border-b border-cal-gray-200 shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant={view === "day" ? "default" : "outline"}
            size="icon"
            onClick={() => setView("day")}
            className={cn(
              "h-8 w-8",
              view === "day"
                ? "bg-cal-primary hover:bg-cal-primary-dark"
                : "border-cal-gray-300 hover:bg-cal-gray-50"
            )}
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={view === "week" ? "default" : "outline"}
            size="icon"
            onClick={() => setView("week")}
            className={cn(
              "h-8 w-8",
              view === "week"
                ? "bg-cal-primary hover:bg-cal-primary-dark"
                : "border-cal-gray-300 hover:bg-cal-gray-50"
            )}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === "month" ? "default" : "outline"}
            size="icon"
            onClick={() => setView("month")}
            className={cn(
              "h-8 w-8",
              view === "month"
                ? "bg-cal-primary hover:bg-cal-primary-dark"
                : "border-cal-gray-300 hover:bg-cal-gray-50"
            )}
          >
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-cal-gray-700">
            <User className="h-4 w-4" />
            <span className="font-medium">{user?.login}</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="flex items-center gap-2 border-cal-gray-300 hover:bg-red-50 hover:border-red-300 hover:text-red-700"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>
  );
}
