// controllers/analytics.controller.js
const [users, vehicles, trips] = await Promise.all([
  supabase.from('users').select('role'),
  supabase.from('vehicles').select('id', { count: 'exact' }),
  supabase.from('trips').select('id', { count: 'exact' })
]);
// Filter counts from 'users' result based on role
