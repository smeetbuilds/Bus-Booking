import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ArrowRight } from "lucide-react";

interface RouteMapProps {
  from: string;
  to: string;
  boardingPoints: string[];
  droppingPoints: string[];
  duration: string;
}

export default function RouteMap({ from, to, boardingPoints, droppingPoints, duration }: RouteMapProps) {
  const allStops = [
    ...boardingPoints.map((p) => ({ name: p, type: "boarding" as const })),
    ...droppingPoints.map((p) => ({ name: p, type: "dropping" as const })),
  ];

  return (
    <Card data-testid="route-map">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5 text-muted-foreground" />
          Route Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-1">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-semibold">{from}</p>
              <p className="text-[10px] text-muted-foreground">Start</p>
            </div>
            <div className="flex-1 mx-4 relative">
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full animate-pulse"
                  style={{
                    background: "linear-gradient(90deg, #22c55e, #4ECDC4, #D84E55)",
                    width: "100%",
                  }}
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card border rounded-full px-2 py-0.5">
                <span className="text-[10px] font-medium text-muted-foreground">{duration}</span>
              </div>
              {allStops.map((stop, i) => {
                const position = ((i + 1) / (allStops.length + 1)) * 100;
                return (
                  <div
                    key={stop.name + i}
                    className="absolute -top-3"
                    style={{ left: `${position}%`, transform: "translateX(-50%)" }}
                  >
                    <div className={`w-3 h-3 rounded-full border-2 border-white ${stop.type === "boarding" ? "bg-green-400" : "bg-red-400"}`} title={stop.name} />
                    <p className="text-[8px] text-muted-foreground mt-3 whitespace-nowrap max-w-[60px] truncate text-center">{stop.name}</p>
                  </div>
                );
              })}
            </div>
            <div className="text-center">
              <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-1">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-semibold">{to}</p>
              <p className="text-[10px] text-muted-foreground">End</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div>
              <p className="text-xs font-medium text-green-600 dark:text-green-400 mb-1">Boarding Points</p>
              {boardingPoints.map((p) => (
                <div key={p} className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                  {p}
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-medium text-red-600 dark:text-red-400 mb-1">Dropping Points</p>
              {droppingPoints.map((p) => (
                <div key={p} className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
