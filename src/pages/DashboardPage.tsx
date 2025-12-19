// src/pages/DashboardPage.tsx
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MonthView } from "@/components/MonthView";
import { WeekView } from "@/components/WeekView";
import { DayView } from "@/components/DayView";
import { DaySidebar } from "@/components/DaySidebar";
import { Sidebar } from "@/components/Sidebar";
import { useAppointmentStore } from "@/store/appointmentStore";

export function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState<"month" | "week" | "day">("month");
  const { fetchAppointments, appointments } = useAppointmentStore();

  // Cargar citas al cambiar la fecha
  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // Cambiar a vista diaria al hacer clic en una fecha
    if (view !== "day") {
      setView("day");
    }
  };

  const handleAddAppointment = () => {
    // Lógica para abrir el formulario de nuevo turno
    console.log("Nuevo turno");
  };

  const renderView = () => {
    switch (view) {
      case "week":
        return (
          <WeekView
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            onViewChange={setView}
          />
        );
      case "day":
        return (
          <DayView
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            onViewChange={setView}
          />
        );
      default:
        return (
          <MonthView
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            view={view}
            onViewChange={setView}
          />
        );
    }
  };

  return (
    <div className="flex h-screen bg-cal-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden ml-56">
        <Header view={view} setView={setView} />

        <main className="flex-1 overflow-hidden flex">
          <div className="flex-1 overflow-auto p-6">{renderView()}</div>

          <DaySidebar
            selectedDate={selectedDate}
            appointments={appointments}
            onAddAppointment={handleAddAppointment}
          />
        </main>
      </div>
    </div>
  );
}
