import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, List, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface HeaderProps {
  view: "month" | "week" | "day";
  setView: (view: "month" | "week" | "day") => void;
}

export function Header({ view, setView }: HeaderProps) {
  return (
    <header className="bg-white border-b border-cal-gray-200 shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-cal-gray-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-cal-gray-100"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 border-cal-gray-300 hover:bg-cal-gray-50"
            >
              Hoy
            </Button>
          </div>
          <h2 className="text-xl font-semibold text-cal-gray-900">
            {format(new Date(), "MMMM yyyy", { locale: es })}
          </h2>
        </div>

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
      </div>
    </header>
  );
}
