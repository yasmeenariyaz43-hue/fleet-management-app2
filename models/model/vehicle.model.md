# Vehicle Model
- **Table Name**: `vehicles`
- **Columns**:
  - `id`: uuid (Primary Key, Auto-generated)
  - `name`: text (Required)
  - `registration_number`: text (Unique, Required)
  - `allowed_passengers`: integer (Required)
  - `isAvailable`: boolean (Default: true)
  - `driver_id`: uuid (Foreign Key -> users.id, Nullable)
  - `rate_per_km`: numeric (Required)
  - `owner_id`: uuid (Foreign Key -> users.id, Required)
  - `created_at`: timestamp (Default: now())

- **Relationships**:
  - Belongs to `users` (Owner)
  - Belongs to `users` (Driver)
