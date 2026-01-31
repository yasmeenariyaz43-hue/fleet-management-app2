# Trip Model
- **Table Name**: `trips`
- **Columns**:
  - `id`: uuid (Primary Key, Auto-generated)
  - `customer_id`: uuid (Foreign Key -> users.id, Required)
  - `vehicle_id`: uuid (Foreign Key -> vehicles.id, Required)
  - `start_date`: date (Required)
  - `end_date`: date (Required)
  - `location`: text (Required)
  - `distance_km`: numeric (Required)
  - `passengers`: integer (Required)
  - `tripCost`: numeric (Default: 0)
  - `isCompleted`: boolean (Default: false)
  - `created_at`: timestamp (Default: now())

- **Relationships**:
  - Belongs to `users` (Customer)
  - Belongs to `vehicles` (Assigned Transport)
