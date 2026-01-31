# User Model
- **Table Name**: `users`
- **Columns**:
  - `id`: uuid (Primary Key, Auto-generated)
  - `name`: text (Required)
  - `email`: text (Unique, Required)
  - `password`: text (Required, Raw Storage)
  - `role`: text (Constraint: 'customer' | 'owner' | 'driver')
  - `created_at`: timestamp (Default: now())

- **Relationships**:
  - One-to-Many with `vehicles` (as Owner)
  - One-to-Many with `trips` (as Customer)
  - One-to-One with `vehicles` (as Driver)
