// controllers/trip.controller.js
const { data: vehicle } = await supabase.from('vehicles').select('*').eq('id', vehicle_id).single();

if (!vehicle.isAvailable) throw new Error("Vehicle not available");
if (passengers > vehicle.allowed_passengers) throw new Error("Too many passengers");

// Create trip and then update vehicle status
await supabase.from('vehicles').update({ isAvailable: false }).eq('id', vehicle_id);
