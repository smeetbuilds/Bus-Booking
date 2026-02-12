import { useState } from "react";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buses, routes, type Bus } from "@/lib/mock-data";
import AdminLayout from "./admin-layout";

const busTypes = ["AC Sleeper", "AC Seater", "AC Semi-Sleeper", "Non-AC Seater", "Non-AC Sleeper"];

const emptyForm = {
  name: "",
  operator: "",
  type: "AC Seater",
  routeId: "",
  price: 0,
  totalSeats: 40,
  hasUpperDeck: false,
};

function MiniSeatGrid({ totalSeats, hasUpperDeck }: { totalSeats: number; hasUpperDeck: boolean }) {
  const lowerSeats = hasUpperDeck ? Math.ceil(totalSeats * 0.6) : totalSeats;
  const upperSeats = hasUpperDeck ? totalSeats - lowerSeats : 0;
  const cols = 5;

  function renderDots(count: number) {
    const rows = Math.ceil(count / cols);
    return (
      <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: rows * cols }).map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < count
                ? Math.random() > 0.65
                  ? "bg-red-400"
                  : "bg-green-400"
                : "bg-transparent"
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <div>
        <span className="text-xs text-muted-foreground">Lower</span>
        {renderDots(lowerSeats)}
      </div>
      {hasUpperDeck && (
        <div>
          <span className="text-xs text-muted-foreground">Upper</span>
          {renderDots(upperSeats)}
        </div>
      )}
    </div>
  );
}

export default function BusesManagement() {
  const [busList, setBusList] = useState<Bus[]>([...buses]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBus, setEditingBus] = useState<Bus | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  function openAddDialog() {
    setEditingBus(null);
    setFormData(emptyForm);
    setDialogOpen(true);
  }

  function openEditDialog(bus: Bus) {
    setEditingBus(bus);
    setFormData({
      name: bus.name,
      operator: bus.operator,
      type: bus.type,
      routeId: bus.routeId,
      price: bus.price,
      totalSeats: bus.totalSeats,
      hasUpperDeck: bus.hasUpperDeck,
    });
    setDialogOpen(true);
  }

  function handleDelete(busId: string) {
    setBusList((prev) => prev.filter((b) => b.id !== busId));
  }

  function handleSave() {
    const route = routes.find((r) => r.id === formData.routeId);
    if (editingBus) {
      setBusList((prev) =>
        prev.map((b) =>
          b.id === editingBus.id
            ? {
                ...b,
                name: formData.name,
                operator: formData.operator,
                type: formData.type,
                routeId: formData.routeId,
                price: formData.price,
                totalSeats: formData.totalSeats,
                hasUpperDeck: formData.hasUpperDeck,
                from: route?.from ?? b.from,
                to: route?.to ?? b.to,
              }
            : b
        )
      );
    } else {
      const newBus: Bus = {
        id: `b${Date.now()}`,
        name: formData.name,
        operator: formData.operator,
        type: formData.type,
        routeId: formData.routeId,
        price: formData.price,
        totalSeats: formData.totalSeats,
        hasUpperDeck: formData.hasUpperDeck,
        from: route?.from ?? "",
        to: route?.to ?? "",
        rating: 0,
        totalRatings: 0,
        amenities: [],
        departureTime: "00:00",
        arrivalTime: "00:00",
        duration: route?.duration ?? "",
        seatsAvailable: formData.totalSeats,
        boardingPoints: [],
        droppingPoints: [],
      };
      setBusList((prev) => [...prev, newBus]);
    }
    setDialogOpen(false);
  }

  return (
    <AdminLayout>
      <div data-testid="buses-management">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <h2 className="text-2xl font-bold" data-testid="text-buses-title">Buses Management</h2>
          <Button onClick={openAddDialog} data-testid="button-add-bus">
            <Plus />
            Add New Bus
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {busList.map((bus) => (
            <Card key={bus.id} data-testid={`card-bus-${bus.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base" data-testid={`text-bus-name-${bus.id}`}>{bus.name}</CardTitle>
                    <p className="text-sm text-muted-foreground" data-testid={`text-bus-operator-${bus.id}`}>{bus.operator}</p>
                  </div>
                  <Badge variant="secondary" className="no-default-hover-elevate" data-testid={`badge-bus-type-${bus.id}`}>
                    {bus.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm" data-testid={`text-bus-route-${bus.id}`}>
                  <span className="text-muted-foreground">Route: </span>
                  {bus.from} - {bus.to}
                </div>
                <div className="flex items-center gap-4 flex-wrap text-sm">
                  <span data-testid={`text-bus-seats-${bus.id}`}>Seats: {bus.totalSeats}</span>
                  <span data-testid={`text-bus-price-${bus.id}`}>Rs. {bus.price}</span>
                  <span className="flex items-center gap-1" data-testid={`text-bus-rating-${bus.id}`}>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {bus.rating}
                  </span>
                </div>
                <MiniSeatGrid totalSeats={bus.totalSeats} hasUpperDeck={bus.hasUpperDeck} />
              </CardContent>
              <CardFooter className="gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditDialog(bus)}
                  data-testid={`button-edit-bus-${bus.id}`}
                >
                  <Pencil />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(bus.id)}
                  data-testid={`button-delete-bus-${bus.id}`}
                >
                  <Trash2 />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent data-testid="dialog-bus-form">
            <DialogHeader>
              <DialogTitle>{editingBus ? "Edit Bus" : "Add New Bus"}</DialogTitle>
              <DialogDescription>
                {editingBus ? "Update the bus details below." : "Fill in the details for the new bus."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="busName">Bus Name</Label>
                <Input
                  id="busName"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-bus-name"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="operator">Operator</Label>
                <Input
                  id="operator"
                  value={formData.operator}
                  onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
                  data-testid="input-bus-operator"
                />
              </div>
              <div className="grid gap-2">
                <Label>Type</Label>
                <Select value={formData.type} onValueChange={(val) => setFormData({ ...formData, type: val })}>
                  <SelectTrigger data-testid="select-bus-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {busTypes.map((t) => (
                      <SelectItem key={t} value={t} data-testid={`option-type-${t}`}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Route</Label>
                <Select value={formData.routeId} onValueChange={(val) => setFormData({ ...formData, routeId: val })}>
                  <SelectTrigger data-testid="select-bus-route">
                    <SelectValue placeholder="Select a route" />
                  </SelectTrigger>
                  <SelectContent>
                    {routes.map((r) => (
                      <SelectItem key={r.id} value={r.id} data-testid={`option-route-${r.id}`}>
                        {r.from} - {r.to}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price (Rs.)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  data-testid="input-bus-price"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="totalSeats">Total Seats</Label>
                <Input
                  id="totalSeats"
                  type="number"
                  value={formData.totalSeats}
                  onChange={(e) => setFormData({ ...formData, totalSeats: Number(e.target.value) })}
                  data-testid="input-bus-seats"
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="hasUpperDeck"
                  checked={formData.hasUpperDeck}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasUpperDeck: checked })}
                  data-testid="switch-upper-deck"
                />
                <Label htmlFor="hasUpperDeck">Has Upper Deck</Label>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} data-testid="button-cancel-bus">
                Cancel
              </Button>
              <Button onClick={handleSave} data-testid="button-save-bus">
                {editingBus ? "Update" : "Add"} Bus
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
