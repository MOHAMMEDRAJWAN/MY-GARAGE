import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Helper to calculate status based on km
export const calculateServiceStatus = (currentOdo, lastServicedKm, intervalKm) => {
  const kmSinceService = currentOdo - lastServicedKm;
  const remaining = intervalKm - kmSinceService;
  
  if (remaining < 0) return 'Overdue';
  if (remaining < intervalKm * 0.1) return 'Needs Check'; // 10% remaining
  return 'Good';
};

const useGarageStore = create(
  persist(
    (set) => ({
      vehicles: [
        {
          id: 'v1',
          name: 'Royal Enfield Continental GT 650',
          type: 'bike',
          modelUrl: '/models/bike_base.glb', // Placeholder
          imageUrl: null,
          activeAccessories: [],
          maintenance: {
            trackingInterval: 'weekly', // 'daily', 'weekly', 'monthly', 'never'
            lastTrackedDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // Simulated to be overdue for demonstration
            statsHistory: [
              { date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), odometer: 12000, fuelEconomy: 21 },
              { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), odometer: 12250, fuelEconomy: 22.5 },
            ],
            kilometers: 12500,
            fuelEconomy: 22.5,
            consumables: [
              { id: 'c1', name: 'Engine Oil', lastServicedKm: 10000, intervalKm: 5000 },
              { id: 'c2', name: 'Brake Pads', lastServicedKm: 8000, intervalKm: 10000 },
              { id: 'c3', name: 'Chain Lube', lastServicedKm: 12000, intervalKm: 500 }
            ],
            history: [] // Past service logs
          }
        }
      ],
      activeVehicleId: 'v1',
      setActiveVehicle: (id) => set({ activeVehicleId: id }),
      
      addVehicle: (vehicleData) => set((state) => {
        const newVehicleId = 'v' + Date.now();
        const newVehicle = {
          id: newVehicleId,
          activeAccessories: [],
          ...vehicleData
        };
        // Auto-set as active if it's the first or user just added it
        return { 
          vehicles: [...state.vehicles, newVehicle],
          activeVehicleId: newVehicleId 
        };
      }),
      
      passiveGears: {
        helmets: [{ id: 'h1', name: 'Arai RX-7V Racing' }],
        jackets: [{ id: 'j1', name: 'Alpinestars Leather' }],
        boots: [],
        raincoats: []
      },
      addPassiveGear: (category, gear) => set((state) => ({
        passiveGears: {
          ...state.passiveGears,
          [category]: [...state.passiveGears[category], gear]
        }
      })),
      
      logService: (vehicleId, serviceLog) => set((state) => ({
        vehicles: state.vehicles.map(v => {
          if (v.id === vehicleId) {
            let updatedConsumables = [...v.maintenance.consumables];
            if (serviceLog.isCustom) {
               // Add new consumable
               updatedConsumables.push({
                 id: 'c' + Date.now(),
                 name: serviceLog.customName,
                 lastServicedKm: serviceLog.odometer,
                 intervalKm: serviceLog.customInterval || 10000 // default interval
               });
            } else {
               // Update existing
               updatedConsumables = updatedConsumables.map(c => 
                 c.id === serviceLog.consumableId 
                   ? { ...c, lastServicedKm: serviceLog.odometer }
                   : c
               );
            }
            return {
              ...v,
              maintenance: {
                ...v.maintenance,
                kilometers: Math.max(v.maintenance.kilometers, serviceLog.odometer),
                consumables: updatedConsumables,
                history: [
                  { ...serviceLog, date: new Date().toISOString() }, 
                  ...v.maintenance.history
                ]
              }
            };
          }
          return v;
        })
      })),
      
      updateVehicleStats: (vehicleId, stats) => set((state) => ({
        vehicles: state.vehicles.map(v =>
          v.id === vehicleId
            ? { ...v, maintenance: { ...v.maintenance, ...stats } }
            : v
        )
      })),
      
      toggleAccessory: (vehicleId, accessoryId) => set((state) => ({
        vehicles: state.vehicles.map(v => {
          if (v.id === vehicleId) {
            const hasAcc = v.activeAccessories.includes(accessoryId);
            return {
              ...v,
              activeAccessories: hasAcc
                ? v.activeAccessories.filter(a => a !== accessoryId)
                : [...v.activeAccessories, accessoryId]
            };
          }
          return v;
        })
      })),
      
      updateTrackingPreference: (vehicleId, interval) => set((state) => ({
        vehicles: state.vehicles.map(v => 
          v.id === vehicleId
            ? { ...v, maintenance: { ...v.maintenance, trackingInterval: interval } }
            : v
        )
      })),

      logPeriodicStats: (vehicleId, odometer, fuelEconomy) => set((state) => ({
        vehicles: state.vehicles.map(v => {
          if (v.id === vehicleId) {
            const newStat = {
              date: new Date().toISOString(),
              odometer: Number(odometer),
              fuelEconomy: Number(fuelEconomy)
            };
            return {
              ...v,
              maintenance: {
                ...v.maintenance,
                kilometers: Math.max(v.maintenance.kilometers, Number(odometer)),
                fuelEconomy: Number(fuelEconomy),
                lastTrackedDate: new Date().toISOString(),
                statsHistory: [...(v.maintenance.statsHistory || []), newStat]
              }
            };
          }
          return v;
        })
      }))
    }),
    {
      name: 'garage-storage',
    }
  )
);

export default useGarageStore;
