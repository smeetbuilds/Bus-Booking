import { useState } from "react";
import AdminLayout from "./admin-layout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Star, Phone, Mail, Bus, User } from "lucide-react";

type Operator = {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  busCount: number;
  rating: number;
  status: "active" | "inactive";
};

const mockOperators: Operator[] = [
  { id: "op1", name: "VRL Travels", contactPerson: "Vijay Raghavan", phone: "+91 98765 43210", email: "info@vrltravels.com", busCount: 12, rating: 4.5, status: "active" as const },
  { id: "op2", name: "SRS Travels", contactPerson: "Suresh Kumar", phone: "+91 87654 32109", email: "contact@srstravels.com", busCount: 8, rating: 4.2, status: "active" as const },
  { id: "op3", name: "Orange Travels", contactPerson: "Ravi Shankar", phone: "+91 76543 21098", email: "support@orangetravels.com", busCount: 15, rating: 4.7, status: "active" as const },
  { id: "op4", name: "KSRTC Airavat", contactPerson: "Admin Dept", phone: "+91 80 2287 3377", email: "ksrtc@karnataka.gov.in", busCount: 45, rating: 4.3, status: "active" as const },
  { id: "op5", name: "Neeta Travels", contactPerson: "Neeta Patel", phone: "+91 65432 10987", email: "bookings@neetatravels.com", busCount: 10, rating: 4.1, status: "inactive" as const },
  { id: "op6", name: "Paulo Travels", contactPerson: "Paulo Fernandes", phone: "+91 54321 09876", email: "info@paulotravels.com", busCount: 18, rating: 4.6, status: "active" as const },
];

export default function OperatorsManagement() {
  const [operators, setOperators] = useState<Operator[]>(mockOperators);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingOperator, setEditingOperator] = useState<Operator | null>(null);
  const [deletingOperator, setDeletingOperator] = useState<Operator | null>(null);

  const [formName, setFormName] = useState("");
  const [formContactPerson, setFormContactPerson] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formStatus, setFormStatus] = useState(true);

  const openAddDialog = () => {
    setEditingOperator(null);
    setFormName("");
    setFormContactPerson("");
    setFormPhone("");
    setFormEmail("");
    setFormStatus(true);
    setDialogOpen(true);
  };

  const openEditDialog = (op: Operator) => {
    setEditingOperator(op);
    setFormName(op.name);
    setFormContactPerson(op.contactPerson);
    setFormPhone(op.phone);
    setFormEmail(op.email);
    setFormStatus(op.status === "active");
    setDialogOpen(true);
  };

  const openDeleteDialog = (op: Operator) => {
    setDeletingOperator(op);
    setDeleteDialogOpen(true);
  };

  const handleSave = () => {
    if (editingOperator) {
      setOperators((prev) =>
        prev.map((op) =>
          op.id === editingOperator.id
            ? {
                ...op,
                name: formName,
                contactPerson: formContactPerson,
                phone: formPhone,
                email: formEmail,
                status: formStatus ? "active" : "inactive",
              }
            : op
        )
      );
    } else {
      const newOp: Operator = {
        id: `op${Date.now()}`,
        name: formName,
        contactPerson: formContactPerson,
        phone: formPhone,
        email: formEmail,
        busCount: 0,
        rating: 0,
        status: formStatus ? "active" : "inactive",
      };
      setOperators((prev) => [...prev, newOp]);
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (deletingOperator) {
      setOperators((prev) => prev.filter((op) => op.id !== deletingOperator.id));
    }
    setDeleteDialogOpen(false);
    setDeletingOperator(null);
  };

  return (
    <AdminLayout>
      <div data-testid="operators-management-page">
        <div className="flex flex-row flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold" data-testid="text-operators-title">
            Operators Management
          </h2>
          <Button onClick={openAddDialog} data-testid="button-add-operator">
            <Plus />
            Add New Operator
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="operators-grid">
          {operators.map((op) => (
            <Card key={op.id} data-testid={`card-operator-${op.id}`}>
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2 pb-3">
                <CardTitle className="text-lg" data-testid={`text-operator-name-${op.id}`}>
                  {op.name}
                </CardTitle>
                <Badge
                  variant={op.status === "active" ? "default" : "secondary"}
                  data-testid={`badge-status-${op.id}`}
                >
                  {op.status === "active" ? "Active" : "Inactive"}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-contact-${op.id}`}>
                  <User className="h-4 w-4 shrink-0" />
                  <span>{op.contactPerson}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-phone-${op.id}`}>
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{op.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-email-${op.id}`}>
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{op.email}</span>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1 text-sm" data-testid={`text-bus-count-${op.id}`}>
                    <Bus className="h-4 w-4 shrink-0" />
                    <span>{op.busCount} buses</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm" data-testid={`text-rating-${op.id}`}>
                    <Star className="h-4 w-4 shrink-0 fill-yellow-400 text-yellow-400" />
                    <span>{op.rating}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-row flex-wrap gap-2 justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditDialog(op)}
                  data-testid={`button-edit-${op.id}`}
                >
                  <Pencil />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => openDeleteDialog(op)}
                  data-testid={`button-delete-${op.id}`}
                >
                  <Trash2 />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent data-testid="dialog-operator-form">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">
                {editingOperator ? "Edit Operator" : "Add New Operator"}
              </DialogTitle>
              <DialogDescription>
                {editingOperator
                  ? "Update the operator details below."
                  : "Fill in the details to add a new operator."}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="operator-name">Operator Name</Label>
                <Input
                  id="operator-name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter operator name"
                  data-testid="input-operator-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-person">Contact Person</Label>
                <Input
                  id="contact-person"
                  value={formContactPerson}
                  onChange={(e) => setFormContactPerson(e.target.value)}
                  placeholder="Enter contact person name"
                  data-testid="input-contact-person"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="Enter phone number"
                  data-testid="input-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="Enter email address"
                  data-testid="input-email"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="status-switch">Status</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {formStatus ? "Active" : "Inactive"}
                  </span>
                  <Switch
                    id="status-switch"
                    checked={formStatus}
                    onCheckedChange={setFormStatus}
                    data-testid="switch-status"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)} data-testid="button-cancel">
                Cancel
              </Button>
              <Button onClick={handleSave} data-testid="button-save">
                {editingOperator ? "Save Changes" : "Add Operator"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent data-testid="dialog-delete-confirm">
            <DialogHeader>
              <DialogTitle data-testid="text-delete-title">Delete Operator</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete{" "}
                <span className="font-semibold">{deletingOperator?.name}</span>? This
                action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDeleteDialogOpen(false)}
                data-testid="button-cancel-delete"
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDelete}
                data-testid="button-confirm-delete"
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
