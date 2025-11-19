import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import carIcon from "@/assets/car-icon.png";
import bikeIcon from "@/assets/bike-icon.png";
import electricIcon from "@/assets/electric-icon.png";
import truckIcon from "@/assets/truck-icon.png";

const vehicleTypes = [
  { id: "private", name: "Private", icon: carIcon },
  { id: "two-wheeler", name: "Two-Wheeler", icon: bikeIcon },
  { id: "electric", name: "Electric", icon: electricIcon },
  { id: "commercial", name: "Commercial", icon: truckIcon },
];

const VehicleForm = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-lg p-8 border border-border">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-center mb-6">
                Select Vehicle Type<span className="text-accent">*</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {vehicleTypes.map((vehicle) => (
                  <button
                    key={vehicle.id}
                    onClick={() => setSelectedVehicle(vehicle.id)}
                    className={`p-6 rounded-xl border-2 transition-all hover:shadow-lg ${
                      selectedVehicle === vehicle.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={vehicle.icon}
                      alt={vehicle.name}
                      className="w-16 h-16 mx-auto mb-3 object-contain"
                    />
                    <p className="text-sm font-medium text-center">{vehicle.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="vehicleNumber" className="text-base font-semibold mb-2 block">
                Enter Vehicle Number
              </Label>
              <Input
                id="vehicleNumber"
                type="text"
                placeholder="Enter Vehicle Number"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                className="text-base"
              />
              <p className="text-sm text-muted-foreground mt-2">
                Enter your vehicle registration number without spaces
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                I agree to the{" "}
                <a href="/terms" className="text-primary underline hover:text-primary/80">
                  terms & conditions
                </a>{" "}
                and the{" "}
                <a href="/privacy" className="text-primary underline hover:text-primary/80">
                  privacy policy
                </a>
                , and authorize ApnaChallan to fetch my vehicle registration and challan details from
                the Government database.
              </Label>
            </div>

            <Button
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6 rounded-xl"
              disabled={!selectedVehicle || !vehicleNumber || !agreedToTerms}
            >
              Check Challan Status
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleForm;
