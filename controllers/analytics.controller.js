const supabase = require('../config/supabase');

exports.getAnalytics = async (req, res) => {
    // Run counts in parallel using Supabase select with count option
    const [cust, own, driv, veh, trip] = await Promise.all([
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'owner'),
        supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'driver'),
        supabase.from('vehicles').select('*', { count: 'exact', head: true }),
        supabase.from('trips').select('*', { count: 'exact', head: true })
    ]);

    res.status(200).json({
        totalCustomers: cust.count,
        totalOwners: own.count,
        totalDrivers: driv.count,
        totalVehicles: veh.count,
        totalTrips: trip.count
    });
};
