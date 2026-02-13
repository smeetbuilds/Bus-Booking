import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Bus } from "@/lib/mock-data";
import {
  X,
  Star,
  Clock,
  MapPin,
  IndianRupee,
  Wifi,
  BatteryCharging,
  Armchair,
  Tv,
  Droplets,
  Cookie,
} from "lucide-react";

const amenityIcons: Record<string, typeof Wifi> = {
  WiFi: Wifi,
  "Charging Point": BatteryCharging,
  Blanket: Armchair,
  TV: Tv,
  "Water Bottle": Droplets,
  Snacks: Cookie,
  "Reading Light": Tv,
};

interface BusComparisonProps {
  buses: Bus[];
  onRemove: (busId: string) => void;
  onClose: () => void;
  onSelectBus: (busId: string) => void;
}

export default function BusComparison({ buses, onRemove, onClose, onSelectBus }: BusComparisonProps) {
  if (buses.length === 0) return null;

  const rows = [
    { label: "Operator", render: (b: Bus) => b.operator },
    { label: "Type", render: (b: Bus) => b.type },
    { label: "Rating", render: (b: Bus) => (
      <div className="flex items-center gap-1">
        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
        <span className="font-medium">{b.rating}</span>
        <span className="text-xs text-muted-foreground">({b.totalRatings})</span>
      </div>
    )},
    { label: "Departure", render: (b: Bus) => b.departureTime },
    { label: "Arrival", render: (b: Bus) => b.arrivalTime },
    { label: "Duration", render: (b: Bus) => b.duration },
    { label: "Price", render: (b: Bus) => (
      <div className="flex items-center gap-0.5 font-semibold">
        <IndianRupee className="h-3.5 w-3.5" />
        {b.price}
      </div>
    )},
    { label: "Seats Available", render: (b: Bus) => (
      <span className={b.seatsAvailable <= 5 ? "text-red-500 font-medium" : ""}>
        {b.seatsAvailable}
      </span>
    )},
    { label: "Amenities", render: (b: Bus) => (
      <div className="flex flex-wrap gap-1">
        {b.amenities.map((a) => {
          const Icon = amenityIcons[a];
          return Icon ? (
            <div key={a} className="flex items-center gap-0.5 text-xs text-muted-foreground" title={a}>
              <Icon className="h-3 w-3" />
            </div>
          ) : null;
        })}
      </div>
    )},
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" data-testid="comparison-modal">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
          <CardTitle className="text-lg">Compare Buses</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-comparison">
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 w-28 text-muted-foreground font-medium">Feature</th>
                  {buses.map((bus) => (
                    <th key={bus.id} className="p-2 text-left min-w-[180px]">
                      <div className="flex items-start justify-between gap-1">
                        <div>
                          <p className="font-semibold text-xs">{bus.name}</p>
                          <p className="text-xs text-muted-foreground">{bus.from} to {bus.to}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0" onClick={() => onRemove(bus.id)}>
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b last:border-b-0">
                    <td className="p-2 text-muted-foreground font-medium text-xs">{row.label}</td>
                    {buses.map((bus) => (
                      <td key={bus.id} className="p-2 text-xs">{row.render(bus)}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-2" />
                  {buses.map((bus) => (
                    <td key={bus.id} className="p-2">
                      <Button size="sm" className="w-full" onClick={() => onSelectBus(bus.id)} data-testid={`button-compare-book-${bus.id}`}>
                        Book Now
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
