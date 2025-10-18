"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import {
  getEventsByMualimId,
  getClassesByMualimId,
  subjects,
  createCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
  getClassById,
  stepenNames,
} from "@/lib/mockData";

export default function PlanerPage() {
  const mualimId = 1; // Mock mualim ID

  // Data
  const myClasses = getClassesByMualimId(mualimId);
  const [events, setEvents] = useState(getEventsByMualimId(mualimId));

  // Selected date for calendar
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Dialog states
  const [isNewEventDialogOpen, setIsNewEventDialogOpen] = useState(false);

  // Form states - Event
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventRazredId, setNewEventRazredId] = useState("");
  const [newEventSubjectId, setNewEventSubjectId] = useState("");
  const [newEventDate, setNewEventDate] = useState<Date | undefined>(new Date());
  const [newEventStartTime, setNewEventStartTime] = useState("10:00");
  const [newEventEndTime, setNewEventEndTime] = useState("11:30");
  const [newEventDescription, setNewEventDescription] = useState("");

  // === HANDLERS ===

  const handleCreateEvent = () => {
    if (!newEventTitle || !newEventRazredId || !newEventDate) {
      alert("Molimo popunite sva obavezna polja!");
      return;
    }

    const newEvent = createCalendarEvent({
      mualimId,
      razredId: parseInt(newEventRazredId),
      subjectId: newEventSubjectId ? parseInt(newEventSubjectId) : undefined,
      title: newEventTitle,
      description: newEventDescription,
      scheduledDate: newEventDate.toISOString().split("T")[0],
      startTime: newEventStartTime,
      endTime: newEventEndTime,
      status: "scheduled",
    });

    setEvents(getEventsByMualimId(mualimId));
    setIsNewEventDialogOpen(false);

    // Reset form
    setNewEventTitle("");
    setNewEventRazredId("");
    setNewEventSubjectId("");
    setNewEventDescription("");
    setNewEventDate(new Date());
    setNewEventStartTime("10:00");
    setNewEventEndTime("11:30");

    alert(`Čas "${newEvent.title}" uspješno zakazan!`);
  };

  const handleDeleteEvent = (eventId: number) => {
    if (confirm("Da li ste sigurni da želite obrisati ovaj čas?")) {
      deleteCalendarEvent(eventId);
      setEvents(getEventsByMualimId(mualimId));
      alert("Čas uspješno obrisan!");
    }
  };

  const handleMarkEventCompleted = (eventId: number) => {
    updateCalendarEvent(eventId, { status: "completed" });
    setEvents(getEventsByMualimId(mualimId));
    alert("Čas označen kao održan!");
  };

  // Filter events by selected date
  const eventsForSelectedDate = events.filter(
    (e) => e.scheduledDate === format(selectedDate, "yyyy-MM-dd")
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              📅 Planer Časova
            </h1>
            <p className="text-slate-600">Zakazivanje i praćenje časova</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/mualim">← Nazad</Link>
          </Button>
        </div>

        {/* Kalendar Content */}
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Kalendar</CardTitle>
                <CardDescription>Odaberite datum da vidite zakazane časove</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Events for selected date */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Časovi za {format(selectedDate, "dd.MM.yyyy")}</CardTitle>
                    <CardDescription>
                      {eventsForSelectedDate.length} zakazanih časova
                    </CardDescription>
                  </div>
                  <Dialog open={isNewEventDialogOpen} onOpenChange={setIsNewEventDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm">+ Zakazi čas</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Zakazi novi čas</DialogTitle>
                        <DialogDescription>
                          Popunite detalje o novom času
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="event-title">Naslov časa *</Label>
                          <Input
                            id="event-title"
                            placeholder="npr. Akida - Lekcija o Imanu"
                            value={newEventTitle}
                            onChange={(e) => setNewEventTitle(e.target.value)}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="event-razred">Razred *</Label>
                            <Select value={newEventRazredId} onValueChange={setNewEventRazredId}>
                              <SelectTrigger>
                                <SelectValue placeholder="Odaberi razred" />
                              </SelectTrigger>
                              <SelectContent>
                                {myClasses.map((razred) => (
                                  <SelectItem key={razred.id} value={razred.id.toString()}>
                                    {razred.naziv}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="event-subject">Predmet</Label>
                            <Select value={newEventSubjectId} onValueChange={setNewEventSubjectId}>
                              <SelectTrigger>
                                <SelectValue placeholder="Odaberi predmet (opciono)" />
                              </SelectTrigger>
                              <SelectContent>
                                {subjects.map((subject) => (
                                  <SelectItem key={subject.id} value={subject.id.toString()}>
                                    {subject.icon} {subject.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label>Datum *</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full justify-start text-left font-normal">
                                  {newEventDate ? format(newEventDate, "dd.MM.yyyy") : "Odaberi datum"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={newEventDate}
                                  onSelect={setNewEventDate}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div>
                            <Label htmlFor="event-start-time">Početak *</Label>
                            <Input
                              id="event-start-time"
                              type="time"
                              value={newEventStartTime}
                              onChange={(e) => setNewEventStartTime(e.target.value)}
                            />
                          </div>
                          <div>
                            <Label htmlFor="event-end-time">Kraj *</Label>
                            <Input
                              id="event-end-time"
                              type="time"
                              value={newEventEndTime}
                              onChange={(e) => setNewEventEndTime(e.target.value)}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="event-description">Opis/Plan</Label>
                          <Textarea
                            id="event-description"
                            placeholder="Šta planirate da obradite na ovom času?"
                            value={newEventDescription}
                            onChange={(e) => setNewEventDescription(e.target.value)}
                            rows={3}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsNewEventDialogOpen(false)}>
                          Otkaži
                        </Button>
                        <Button onClick={handleCreateEvent}>Zakazi čas</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                {eventsForSelectedDate.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-500 mb-4">Nema zakazanih časova za ovaj datum</p>
                    <Button onClick={() => setIsNewEventDialogOpen(true)} size="sm">
                      Zakazi čas
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {eventsForSelectedDate.map((event) => {
                      const razred = getClassById(event.razredId);
                      const subject = event.subjectId
                        ? subjects.find((s) => s.id === event.subjectId)
                        : null;
                      return (
                        <div
                          key={event.id}
                          className={`p-4 rounded-lg border-2 ${
                            event.status === "scheduled"
                              ? "bg-blue-50 border-blue-200"
                              : event.status === "completed"
                              ? "bg-green-50 border-green-200"
                              : "bg-red-50 border-red-200"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h4 className="font-semibold text-slate-900">{event.title}</h4>
                              <p className="text-sm text-slate-600 mt-1">
                                🕐 {event.startTime} - {event.endTime}
                              </p>
                              <p className="text-sm text-slate-600">
                                🏫 {razred?.naziv}
                                {subject && ` • ${subject.icon} ${subject.name}`}
                              </p>
                              {event.description && (
                                <p className="text-sm text-slate-500 mt-2">{event.description}</p>
                              )}
                            </div>
                            <div className="flex flex-col gap-2">
                              <Badge
                                className={
                                  event.status === "scheduled"
                                    ? "bg-blue-600"
                                    : event.status === "completed"
                                    ? "bg-green-600"
                                    : "bg-red-600"
                                }
                              >
                                {event.status === "scheduled"
                                  ? "Zakazan"
                                  : event.status === "completed"
                                  ? "Održan"
                                  : "Otkazan"}
                              </Badge>
                              {event.status === "scheduled" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleMarkEventCompleted(event.id)}
                                >
                                  Označi kao održan
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-red-600"
                                onClick={() => handleDeleteEvent(event.id)}
                              >
                                Obriši
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
