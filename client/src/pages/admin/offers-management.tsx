import { useState } from "react";
import AdminLayout from "./admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Pencil,
  Trash2,
  Gift,
  Tag,
  Percent,
  IndianRupee,
  Calendar,
  TrendingUp,
} from "lucide-react";

type OfferStatus = "active" | "expired" | "upcoming";

interface Offer {
  id: string;
  code: string;
  discountType: string;
  discountValue: number;
  maxDiscount: number;
  minAmount: number;
  description: string;
  validFrom: string;
  validUntil: string;
  usageCount: number;
  usageLimit: number;
  status: OfferStatus;
  isActive: boolean;
}

const mockOffersList: Offer[] = [
  { id: "of1", code: "FIRST50", discountType: "percentage", discountValue: 50, maxDiscount: 200, minAmount: 300, description: "50% off on first booking, up to Rs. 200", validFrom: "2025-01-01", validUntil: "2025-06-30", usageCount: 456, usageLimit: 1000, status: "active" as const, isActive: true },
  { id: "of2", code: "WEEKEND", discountType: "flat", discountValue: 150, maxDiscount: 150, minAmount: 500, description: "Rs. 150 off on weekend travel", validFrom: "2025-02-01", validUntil: "2025-12-31", usageCount: 312, usageLimit: 500, status: "active" as const, isActive: true },
  { id: "of3", code: "SUMMER25", discountType: "percentage", discountValue: 25, maxDiscount: 300, minAmount: 400, description: "Summer special - 25% off up to Rs. 300", validFrom: "2025-03-01", validUntil: "2025-05-31", usageCount: 189, usageLimit: 2000, status: "active" as const, isActive: true },
  { id: "of4", code: "DIWALI100", discountType: "flat", discountValue: 100, maxDiscount: 100, minAmount: 200, description: "Diwali special flat Rs. 100 off", validFrom: "2024-10-01", validUntil: "2024-11-15", usageCount: 890, usageLimit: 1000, status: "expired" as const, isActive: false },
  { id: "of5", code: "HOLI2025", discountType: "percentage", discountValue: 30, maxDiscount: 250, minAmount: 350, description: "Holi special 30% off", validFrom: "2025-03-10", validUntil: "2025-03-20", usageCount: 0, usageLimit: 500, status: "upcoming" as const, isActive: true },
];

const emptyForm = {
  code: "",
  discountType: "percentage",
  discountValue: 0,
  maxDiscount: 0,
  minAmount: 0,
  description: "",
  validFrom: "",
  validUntil: "",
  usageLimit: 0,
  isActive: true,
};

function getStatusBadge(status: OfferStatus) {
  const styles: Record<OfferStatus, string> = {
    active: "bg-green-600 text-white no-default-hover-elevate",
    expired: "bg-red-600 text-white no-default-hover-elevate",
    upcoming: "bg-blue-600 text-white no-default-hover-elevate",
  };
  return (
    <Badge className={styles[status]} data-testid={`badge-status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}

export default function OffersManagement() {
  const [offers, setOffers] = useState<Offer[]>(mockOffersList);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<Offer | null>(null);
  const [form, setForm] = useState(emptyForm);

  const activeCount = offers.filter((o) => o.status === "active").length;

  function openCreateDialog() {
    setEditingOffer(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEditDialog(offer: Offer) {
    setEditingOffer(offer);
    setForm({
      code: offer.code,
      discountType: offer.discountType,
      discountValue: offer.discountValue,
      maxDiscount: offer.maxDiscount,
      minAmount: offer.minAmount,
      description: offer.description,
      validFrom: offer.validFrom,
      validUntil: offer.validUntil,
      usageLimit: offer.usageLimit,
      isActive: offer.isActive,
    });
    setDialogOpen(true);
  }

  function openDeleteDialog(offer: Offer) {
    setDeletingOffer(offer);
    setDeleteDialogOpen(true);
  }

  function handleSave() {
    if (editingOffer) {
      setOffers((prev) =>
        prev.map((o) =>
          o.id === editingOffer.id
            ? { ...o, ...form, code: form.code.toUpperCase() }
            : o
        )
      );
    } else {
      const newOffer: Offer = {
        id: `of${Date.now()}`,
        ...form,
        code: form.code.toUpperCase(),
        usageCount: 0,
        status: "active" as const,
      };
      setOffers((prev) => [...prev, newOffer]);
    }
    setDialogOpen(false);
  }

  function handleDelete() {
    if (deletingOffer) {
      setOffers((prev) => prev.filter((o) => o.id !== deletingOffer.id));
    }
    setDeleteDialogOpen(false);
    setDeletingOffer(null);
  }

  return (
    <AdminLayout>
      <div className="space-y-6" data-testid="offers-management-page">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gift className="h-6 w-6 text-muted-foreground" />
            <h2 className="text-2xl font-bold" data-testid="text-page-title">
              Offers & Coupons
            </h2>
          </div>
          <Button onClick={openCreateDialog} data-testid="button-create-offer">
            <Plus />
            Create New Offer
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card data-testid="card-active-offers">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Active Offers</CardTitle>
              <Tag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-count">
                {activeCount}
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-total-redemptions">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Redemptions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-redemptions">
                1,234
              </div>
            </CardContent>
          </Card>
          <Card data-testid="card-revenue">
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue from Offers</CardTitle>
              <IndianRupee className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-revenue">
                Rs. 45,600
              </div>
            </CardContent>
          </Card>
        </div>

        <Card data-testid="card-offers-table">
          <CardHeader>
            <CardTitle className="text-lg">All Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="hidden md:block">
              <Table data-testid="table-offers">
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Min Amount</TableHead>
                    <TableHead>Validity</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {offers.map((offer) => (
                    <TableRow key={offer.id} data-testid={`row-offer-${offer.id}`}>
                      <TableCell>
                        <span
                          className="font-bold font-mono text-sm"
                          data-testid={`text-code-${offer.id}`}
                        >
                          {offer.code}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span
                          className="text-sm text-muted-foreground"
                          data-testid={`text-description-${offer.id}`}
                        >
                          {offer.description}
                        </span>
                      </TableCell>
                      <TableCell data-testid={`text-min-amount-${offer.id}`}>
                        Rs. {offer.minAmount}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span data-testid={`text-validity-${offer.id}`}>
                            {offer.validFrom} - {offer.validUntil}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell data-testid={`text-usage-${offer.id}`}>
                        {offer.usageCount} / {offer.usageLimit}
                      </TableCell>
                      <TableCell>{getStatusBadge(offer.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => openEditDialog(offer)}
                            data-testid={`button-edit-${offer.id}`}
                          >
                            <Pencil />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => openDeleteDialog(offer)}
                            data-testid={`button-delete-${offer.id}`}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="md:hidden space-y-4">
              {offers.map((offer) => (
                <Card key={offer.id} data-testid={`card-offer-${offer.id}`}>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold font-mono text-sm" data-testid={`text-mobile-code-${offer.id}`}>
                        {offer.code}
                      </span>
                      {getStatusBadge(offer.status)}
                    </div>
                    <p className="text-sm text-muted-foreground" data-testid={`text-mobile-description-${offer.id}`}>
                      {offer.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Min Amount: </span>
                        <span data-testid={`text-mobile-min-${offer.id}`}>Rs. {offer.minAmount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Usage: </span>
                        <span data-testid={`text-mobile-usage-${offer.id}`}>
                          {offer.usageCount} / {offer.usageLimit}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Valid: </span>
                        <span data-testid={`text-mobile-validity-${offer.id}`}>
                          {offer.validFrom} - {offer.validUntil}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => openEditDialog(offer)}
                        data-testid={`button-mobile-edit-${offer.id}`}
                      >
                        <Pencil />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => openDeleteDialog(offer)}
                        data-testid={`button-mobile-delete-${offer.id}`}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto" data-testid="dialog-offer-form">
            <DialogHeader>
              <DialogTitle data-testid="text-dialog-title">
                {editingOffer ? "Edit Offer" : "Create New Offer"}
              </DialogTitle>
              <DialogDescription>
                {editingOffer
                  ? "Update the offer details below."
                  : "Fill in the details to create a new promotional offer."}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="offerCode">Offer Code</Label>
                <Input
                  id="offerCode"
                  value={form.code}
                  onChange={(e) =>
                    setForm({ ...form, code: e.target.value.toUpperCase() })
                  }
                  placeholder="e.g. SUMMER25"
                  className="font-mono uppercase"
                  data-testid="input-offer-code"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="discountType">Discount Type</Label>
                <Select
                  value={form.discountType}
                  onValueChange={(val) => setForm({ ...form, discountType: val })}
                >
                  <SelectTrigger data-testid="select-discount-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">
                      <span className="flex items-center gap-2">
                        <Percent className="h-3 w-3" /> Percentage
                      </span>
                    </SelectItem>
                    <SelectItem value="flat">
                      <span className="flex items-center gap-2">
                        <IndianRupee className="h-3 w-3" /> Flat Amount
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="discountValue">Discount Value</Label>
                  <Input
                    id="discountValue"
                    type="number"
                    value={form.discountValue || ""}
                    onChange={(e) =>
                      setForm({ ...form, discountValue: Number(e.target.value) })
                    }
                    placeholder={form.discountType === "percentage" ? "e.g. 25" : "e.g. 150"}
                    data-testid="input-discount-value"
                  />
                </div>
                {form.discountType === "percentage" && (
                  <div className="space-y-2">
                    <Label htmlFor="maxDiscount">Max Discount Amount</Label>
                    <Input
                      id="maxDiscount"
                      type="number"
                      value={form.maxDiscount || ""}
                      onChange={(e) =>
                        setForm({ ...form, maxDiscount: Number(e.target.value) })
                      }
                      placeholder="e.g. 200"
                      data-testid="input-max-discount"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="minAmount">Minimum Booking Amount</Label>
                <Input
                  id="minAmount"
                  type="number"
                  value={form.minAmount || ""}
                  onChange={(e) =>
                    setForm({ ...form, minAmount: Number(e.target.value) })
                  }
                  placeholder="e.g. 300"
                  data-testid="input-min-amount"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="validFrom">Valid From</Label>
                  <Input
                    id="validFrom"
                    type="date"
                    value={form.validFrom}
                    onChange={(e) =>
                      setForm({ ...form, validFrom: e.target.value })
                    }
                    data-testid="input-valid-from"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="validUntil">Valid Until</Label>
                  <Input
                    id="validUntil"
                    type="date"
                    value={form.validUntil}
                    onChange={(e) =>
                      setForm({ ...form, validUntil: e.target.value })
                    }
                    data-testid="input-valid-until"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="usageLimit">Usage Limit</Label>
                <Input
                  id="usageLimit"
                  type="number"
                  value={form.usageLimit || ""}
                  onChange={(e) =>
                    setForm({ ...form, usageLimit: Number(e.target.value) })
                  }
                  placeholder="e.g. 1000"
                  data-testid="input-usage-limit"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the offer..."
                  data-testid="input-description"
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="isActive"
                  checked={form.isActive}
                  onCheckedChange={(checked) =>
                    setForm({ ...form, isActive: checked })
                  }
                  data-testid="switch-active"
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button onClick={handleSave} data-testid="button-save-offer">
                {editingOffer ? "Update Offer" : "Create Offer"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent data-testid="dialog-delete-confirm">
            <DialogHeader>
              <DialogTitle data-testid="text-delete-title">Delete Offer</DialogTitle>
              <DialogDescription data-testid="text-delete-description">
                Are you sure you want to delete the offer{" "}
                <span className="font-bold font-mono">{deletingOffer?.code}</span>?
                This action cannot be undone.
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
