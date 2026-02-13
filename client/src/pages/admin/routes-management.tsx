import { useState, Fragment } from "react";
import { Plus, Pencil, Trash2, MapPin, Clock, X, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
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

interface StopPoint {
  name: string;
  time: string;
  address: string;
}

const emptyStop: StopPoint = { name: "", time: "", address: "" };

const emptyForm = {
  from: "",
  to: "",
  distance: "",
  duration: "",
  basePrice: 0,
  boardingPoints: [] as StopPoint[],
  droppingPoints: [] as StopPoint[],
};

export default function RoutesManagement() {
  const [routeList, setRouteList] = useState<BusRoute[]>([...routes]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<BusRoute | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BusRoute | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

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
      boardingPoints: [...route.boardingPoints],
      droppingPoints: [...route.droppingPoints],
    });
    setDialogOpen(true);
  }

  function openDeleteDialog(route: BusRoute) {
    setDeleteTarget(route);
    setDeleteDialogOpen(true);
  }

  function addBoardingPoint() {
    setFormData({
      ...formData,
      boardingPoints: [...formData.boardingPoints, { ...emptyStop }],
    });
  }

  function removeBoardingPoint(index: number) {
    setFormData({
      ...formData,
      boardingPoints: formData.boardingPoints.filter((_, i) => i !== index),
    });
  }

  function updateBoardingPoint(index: number, field: keyof StopPoint, value: string) {
    const updated = [...formData.boardingPoints];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, boardingPoints: updated });
  }

  function addDroppingPoint() {
    setFormData({
      ...formData,
      droppingPoints: [...formData.droppingPoints, { ...emptyStop }],
    });
  }

  function removeDroppingPoint(index: number) {
    setFormData({
      ...formData,
      droppingPoints: formData.droppingPoints.filter((_, i) => i !== index),
    });
  }

  function updateDroppingPoint(index: number, field: keyof StopPoint, value: string) {
    const updated = [...formData.droppingPoints];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, droppingPoints: updated });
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

  function toggleExpand(routeId: string) {
    setExpandedRow(expandedRow === routeId ? null : routeId);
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
                  <TableHead className="w-10"></TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Distance</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Base Price</TableHead>
                  <TableHead>Boarding</TableHead>
                  <TableHead>Dropping</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routeList.map((route) => (
                  <Fragment key={route.id}>
                    <TableRow data-testid={`row-route-${route.id}`} className="cursor-pointer" onClick={() => toggleExpand(route.id)}>
                      <TableCell>
                        <Button variant="ghost" size="icon" data-testid={`button-expand-${route.id}`} onClick={(e) => { e.stopPropagation(); toggleExpand(route.id); }}>
                          {expandedRow === route.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </Button>
                      </TableCell>
                      <TableCell data-testid={`text-from-${route.id}`}>{route.from}</TableCell>
                      <TableCell data-testid={`text-to-${route.id}`}>{route.to}</TableCell>
                      <TableCell data-testid={`text-distance-${route.id}`}>{route.distance}</TableCell>
                      <TableCell data-testid={`text-duration-${route.id}`}>{route.duration}</TableCell>
                      <TableCell data-testid={`text-price-${route.id}`}>Rs. {route.basePrice}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" data-testid={`badge-boarding-count-${route.id}`}>
                          {route.boardingPoints.length} points
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" data-testid={`badge-dropping-count-${route.id}`}>
                          {route.droppingPoints.length} points
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); openEditDialog(route); }}
                            data-testid={`button-edit-route-${route.id}`}
                          >
                            <Pencil />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => { e.stopPropagation(); openDeleteDialog(route); }}
                            data-testid={`button-delete-route-${route.id}`}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                    {expandedRow === route.id && (
                      <TableRow data-testid={`row-route-details-${route.id}`}>
                        <TableCell colSpan={9} className="bg-muted/30 p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div data-testid={`section-boarding-${route.id}`}>
                              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-green-600" />
                                Boarding Points
                              </h4>
                              {route.boardingPoints.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No boarding points added</p>
                              ) : (
                                <div className="space-y-2">
                                  {route.boardingPoints.map((point, idx) => (
                                    <div key={idx} className="flex items-start gap-3 text-sm" data-testid={`boarding-point-${route.id}-${idx}`}>
                                      <div className="flex items-center gap-1.5 min-w-[60px] text-muted-foreground">
                                        <Clock className="h-3 w-3" />
                                        {point.time}
                                      </div>
                                      <div>
                                        <span className="font-medium">{point.name}</span>
                                        <p className="text-muted-foreground text-xs">{point.address}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div data-testid={`section-dropping-${route.id}`}>
                              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-red-600" />
                                Dropping Points
                              </h4>
                              {route.droppingPoints.length === 0 ? (
                                <p className="text-sm text-muted-foreground">No dropping points added</p>
                              ) : (
                                <div className="space-y-2">
                                  {route.droppingPoints.map((point, idx) => (
                                    <div key={idx} className="flex items-start gap-3 text-sm" data-testid={`dropping-point-${route.id}-${idx}`}>
                                      <div className="flex items-center gap-1.5 min-w-[60px] text-muted-foreground">
                                        <Clock className="h-3 w-3" />
                                        {point.time}
                                      </div>
                                      <div>
                                        <span className="font-medium">{point.name}</span>
                                        <p className="text-muted-foreground text-xs">{point.address}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-route-form">
            <DialogHeader>
              <DialogTitle>{editingRoute ? "Edit Route" : "Add New Route"}</DialogTitle>
              <DialogDescription>
                {editingRoute ? "Update the route details, boarding and dropping points below." : "Fill in the details for the new route including boarding and dropping points."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-5 py-4">
              <div className="grid grid-cols-2 gap-4">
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
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="distance">Distance</Label>
                  <Input
                    id="distance"
                    value={formData.distance}
                    onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                    placeholder="e.g. 350 km"
                    data-testid="input-route-distance"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g. 6h 00m"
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

              <Separator />

              <div data-testid="section-form-boarding">
                <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-green-600" />
                    Boarding Points
                  </Label>
                  <Button variant="outline" size="sm" onClick={addBoardingPoint} data-testid="button-add-boarding">
                    <Plus className="h-3 w-3" />
                    Add Boarding Point
                  </Button>
                </div>
                {formData.boardingPoints.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-3 text-center border border-dashed rounded-md" data-testid="text-no-boarding">
                    No boarding points added yet. Click "Add Boarding Point" to begin.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {formData.boardingPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-3 border rounded-md bg-muted/20" data-testid={`form-boarding-${idx}`}>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <Input
                            placeholder="Stop name"
                            value={point.name}
                            onChange={(e) => updateBoardingPoint(idx, "name", e.target.value)}
                            data-testid={`input-boarding-name-${idx}`}
                          />
                          <Input
                            placeholder="Time (e.g. 06:00)"
                            value={point.time}
                            onChange={(e) => updateBoardingPoint(idx, "time", e.target.value)}
                            data-testid={`input-boarding-time-${idx}`}
                          />
                          <Input
                            placeholder="Address / Landmark"
                            value={point.address}
                            onChange={(e) => updateBoardingPoint(idx, "address", e.target.value)}
                            data-testid={`input-boarding-address-${idx}`}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeBoardingPoint(idx)}
                          data-testid={`button-remove-boarding-${idx}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Separator />

              <div data-testid="section-form-dropping">
                <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-red-600" />
                    Dropping Points
                  </Label>
                  <Button variant="outline" size="sm" onClick={addDroppingPoint} data-testid="button-add-dropping">
                    <Plus className="h-3 w-3" />
                    Add Dropping Point
                  </Button>
                </div>
                {formData.droppingPoints.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-3 text-center border border-dashed rounded-md" data-testid="text-no-dropping">
                    No dropping points added yet. Click "Add Dropping Point" to begin.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {formData.droppingPoints.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-3 border rounded-md bg-muted/20" data-testid={`form-dropping-${idx}`}>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <Input
                            placeholder="Stop name"
                            value={point.name}
                            onChange={(e) => updateDroppingPoint(idx, "name", e.target.value)}
                            data-testid={`input-dropping-name-${idx}`}
                          />
                          <Input
                            placeholder="Time (e.g. 09:30)"
                            value={point.time}
                            onChange={(e) => updateDroppingPoint(idx, "time", e.target.value)}
                            data-testid={`input-dropping-time-${idx}`}
                          />
                          <Input
                            placeholder="Address / Landmark"
                            value={point.address}
                            onChange={(e) => updateDroppingPoint(idx, "address", e.target.value)}
                            data-testid={`input-dropping-address-${idx}`}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeDroppingPoint(idx)}
                          data-testid={`button-remove-dropping-${idx}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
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
