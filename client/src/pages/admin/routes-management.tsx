import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { routes, type BusRoute } from "@/lib/mock-data";
import AdminLayout from "./admin-layout";

const emptyForm = { from: "", to: "", distance: "", duration: "", basePrice: 0 };

export default function RoutesManagement() {
  const [routeList, setRouteList] = useState<BusRoute[]>([...routes]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<BusRoute | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BusRoute | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  function openAddDialog() {
    setEditingRoute(null);
    setFormData(emptyForm);
    setDialogOpen(true);
  }

  function openEditDialog(route: BusRoute) {
    setEditingRoute(route);
    setFormData({
      from: route.from,
      to: route.to,
      distance: route.distance,
      duration: route.duration,
      basePrice: route.basePrice,
    });
    setDialogOpen(true);
  }

  function openDeleteDialog(route: BusRoute) {
    setDeleteTarget(route);
    setDeleteDialogOpen(true);
  }

  function handleSave() {
    if (editingRoute) {
      setRouteList((prev) =>
        prev.map((r) =>
          r.id === editingRoute.id
            ? { ...r, ...formData }
            : r
        )
      );
    } else {
      const newRoute: BusRoute = {
        id: `r${Date.now()}`,
        ...formData,
      };
      setRouteList((prev) => [...prev, newRoute]);
    }
    setDialogOpen(false);
  }

  function handleDelete() {
    if (deleteTarget) {
      setRouteList((prev) => prev.filter((r) => r.id !== deleteTarget.id));
    }
    setDeleteDialogOpen(false);
    setDeleteTarget(null);
  }

  return (
    <AdminLayout>
      <div data-testid="routes-management">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <h2 className="text-2xl font-bold" data-testid="text-routes-title">Routes Management</h2>
          <Button onClick={openAddDialog} data-testid="button-add-route">
            <Plus />
            Add New Route
          </Button>
        </div>

        <Card data-testid="card-routes-table">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Distance</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Base Price</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routeList.map((route) => (
                  <TableRow key={route.id} data-testid={`row-route-${route.id}`}>
                    <TableCell data-testid={`text-from-${route.id}`}>{route.from}</TableCell>
                    <TableCell data-testid={`text-to-${route.id}`}>{route.to}</TableCell>
                    <TableCell data-testid={`text-distance-${route.id}`}>{route.distance}</TableCell>
                    <TableCell data-testid={`text-duration-${route.id}`}>{route.duration}</TableCell>
                    <TableCell data-testid={`text-price-${route.id}`}>Rs. {route.basePrice}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(route)}
                          data-testid={`button-edit-route-${route.id}`}
                        >
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteDialog(route)}
                          data-testid={`button-delete-route-${route.id}`}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent data-testid="dialog-route-form">
            <DialogHeader>
              <DialogTitle>{editingRoute ? "Edit Route" : "Add New Route"}</DialogTitle>
              <DialogDescription>
                {editingRoute ? "Update the route details below." : "Fill in the details for the new route."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="from">From City</Label>
                <Input
                  id="from"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  data-testid="input-route-from"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="to">To City</Label>
                <Input
                  id="to"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  data-testid="input-route-to"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="distance">Distance</Label>
                <Input
                  id="distance"
                  value={formData.distance}
                  onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                  data-testid="input-route-distance"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  data-testid="input-route-duration"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="basePrice">Base Price (Rs.)</Label>
                <Input
                  id="basePrice"
                  type="number"
                  value={formData.basePrice}
                  onChange={(e) => setFormData({ ...formData, basePrice: Number(e.target.value) })}
                  data-testid="input-route-price"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} data-testid="button-cancel-route">
                Cancel
              </Button>
              <Button onClick={handleSave} data-testid="button-save-route">
                {editingRoute ? "Update" : "Add"} Route
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent data-testid="dialog-delete-confirm">
            <DialogHeader>
              <DialogTitle>Delete Route</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete the route from {deleteTarget?.from} to {deleteTarget?.to}? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} data-testid="button-cancel-delete">
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDelete} data-testid="button-confirm-delete">
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
