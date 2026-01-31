const supabase = require('../config/supabase');

exports.addVehicle = async (req, res) => {
    try {
        const { name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;

        // Step 1: Check if the user is actually an 'owner'
        const { data: user, error: userError } = await supabase
            .from('users')
            .select('role')
            .eq('id', owner_id)
            .single();

        if (userError || user.role !== 'owner') {
            return res.status(403).json({ message: "Access Denied: Only owners can add vehicles" });
        }

        // Step 2: Insert vehicle into Supabase
        const { data, error } = await supabase
            .from('vehicles')
            .insert([{ 
                name, 
                registration_number, 
                allowed_passengers, 
                rate_per_km, 
                owner_id,
                isAvailable: true // default value
            }])
            .select();

        if (error) throw error;

        res.status(201).json({ message: "Vehicle added successfully", vehicle: data[0] });
        
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
