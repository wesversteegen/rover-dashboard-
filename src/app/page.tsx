"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { DataTable, Rover } from "@/components/DataTable";

// Rover data from the design
const roversData: Rover[] = [
  {
    id: "1",
    name: "Curiosity-X",
    model: "MRV-2024",
    status: "Available",
    location: "Gale Crater",
    pricePerDay: 12500,
  },
  {
    id: "2",
    name: "Perseverance-Pro",
    model: "MRV-2025",
    status: "Available",
    location: "Jezero Crater",
    pricePerDay: 15000,
  },
  {
    id: "3",
    name: "Spirit-Elite",
    model: "MRV-2023",
    status: "Available",
    location: "Columbia Hills",
    pricePerDay: 9800,
  },
  {
    id: "4",
    name: "Opportunity-Max",
    model: "MRV-2023",
    status: "Available",
    location: "Meridiani Planum",
    pricePerDay: 10200,
  },
  {
    id: "5",
    name: "Sojourner-II",
    model: "MRV-2022",
    status: "Available",
    location: "Ares Vallis",
    pricePerDay: 8500,
  },
  // Additional rovers for pagination testing
  {
    id: "6",
    name: "Phoenix-Alpha",
    model: "MRV-2024",
    status: "In Mission",
    location: "Vastitas Borealis",
    pricePerDay: 14000,
  },
  {
    id: "7",
    name: "Viking-Reborn",
    model: "MRV-2023",
    status: "In Mission",
    location: "Chryse Planitia",
    pricePerDay: 11500,
  },
  {
    id: "8",
    name: "Pathfinder-X",
    model: "MRV-2022",
    status: "Maintenance",
    location: "Ares Vallis",
    pricePerDay: 9000,
  },
];

const navItems = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "directions_car", label: "Fleet", active: false },
  { icon: "analytics", label: "Analytics", active: false },
  { icon: "settings", label: "Settings", active: false },
];

// Stats calculated from rover data
const stats = {
  totalRovers: 24,
  available: 18,
  inMission: 4,
  maintenance: 2,
};

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [selectedRover, setSelectedRover] = useState<Rover | null>(null);

  const handleNavItemClick = (item: { label: string }) => {
    setActiveNav(item.label);
  };

  const handleRentClick = (rover: Rover) => {
    setSelectedRover(rover);
    // Here you could open a modal, navigate to a booking page, etc.
    console.log(`Selected rover for rent: ${rover.name}`);
  };

  const currentNavItems = navItems.map((item) => ({
    ...item,
    active: item.label === activeNav,
  }));

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        logo="ROVER HQ"
        navItems={currentNavItems}
        userName="Mission Control"
        userEmail="control@roverhq.com"
        onNavItemClick={handleNavItemClick}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden p-8 gap-8">
        {/* Header */}
        <header className="flex flex-col gap-2">
          <h1 className="text-[32px] font-primary font-bold text-foreground">
            Rover Fleet Management
          </h1>
          <p className="text-base font-secondary text-muted-foreground">
            Monitor and manage your Mars rover fleet
          </p>
        </header>

        {/* Stats Row */}
        <section className="flex gap-6">
          <StatCard label="Total Rovers" value={stats.totalRovers} valueColor="default" />
          <StatCard label="Available" value={stats.available} valueColor="success" />
          <StatCard label="In Mission" value={stats.inMission} valueColor="primary" />
          <StatCard label="Maintenance" value={stats.maintenance} valueColor="warning" />
        </section>

        {/* Table Section */}
        <section className="flex-1 flex flex-col gap-4 min-h-0">
          <h2 className="text-xl font-primary font-bold text-foreground">
            Available Rovers for Rent
          </h2>
          <div className="flex-1 bg-card rounded-lg border border-border overflow-hidden">
            <DataTable data={roversData} onRentClick={handleRentClick} />
          </div>
        </section>
      </main>

      {/* Rover Selection Modal (optional enhancement) */}
      {selectedRover && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setSelectedRover(null)}
        >
          <div
            className="bg-card rounded-lg border border-border p-6 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-primary font-bold text-foreground mb-4">
              Rent {selectedRover.name}?
            </h3>
            <div className="space-y-2 mb-6">
              <p className="text-sm font-secondary text-muted-foreground">
                Model: <span className="text-foreground">{selectedRover.model}</span>
              </p>
              <p className="text-sm font-secondary text-muted-foreground">
                Location: <span className="text-foreground">{selectedRover.location}</span>
              </p>
              <p className="text-sm font-secondary text-muted-foreground">
                Price:{" "}
                <span className="text-primary font-primary font-bold">
                  ${selectedRover.pricePerDay.toLocaleString()}/day
                </span>
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedRover(null)}
                className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground font-secondary text-sm hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Booking confirmed for ${selectedRover.name}!`);
                  setSelectedRover(null);
                }}
                className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-secondary text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
