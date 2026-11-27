# The Wild Oasis

The Wild Oasis is a hotel operations dashboard for managing cabins, guest bookings, check-ins/check-outs, hotel settings, and employee accounts. It is a protected, authenticated web application backed by Supabase.

The interface provides a booking overview, recent-sales analytics, stay-duration reporting, today's arrival/departure activity, and CRUD workflows for cabins and bookings.

## Features

### Authentication and account management

- Email/password login through Supabase Auth
- Protected application routes
- Employee account creation
- Logout
- Update the signed-in user's full name and avatar
- Change the signed-in user's password
- Default avatar fallback

### Dashboard

- Selectable reporting periods: 7, 30, or 90 days
- Number of bookings in the selected period
- Total sales in the selected period
- Number of checked-in and checked-out stays
- Occupancy-rate calculation
- Today's check-in and check-out activity
- Sales chart separated into cabin and extras sales
- Stay-duration summary chart
- Light and dark chart themes

### Booking management

- Paginated booking list with 10 rows per page
- Filter bookings by status: unconfirmed, checked-in, or checked-out
- Sort bookings by start date or total amount
- View detailed booking, guest, cabin, payment, and price information
- Check in an unconfirmed booking
- Require payment confirmation during check-in
- Optionally add breakfast during check-in
- Check out a checked-in booking
- Delete bookings after confirmation

### Cabin management

- View cabin capacity, price, discount, and image
- Create cabins with an image upload
- Edit cabin details and replace cabin images
- Delete cabins
- Filter cabins by discount status
- Sort cabins by name, price, or capacity

### Hotel settings

- Configure minimum and maximum booking length
- Configure maximum guests per booking
- Configure the breakfast price

### General experience

- Responsive sidebar/navigation layout
- Persistent light/dark mode preference
- Toast notifications for success and error states
- Loading and empty states
- Application-level error fallback
- React Query cache and mutation invalidation
- React Query Devtools in development

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite 4 |
| Routing | React Router 6 |
| Server state | TanStack React Query 4 |
| Backend and database | Supabase |
| Authentication | Supabase Auth |
| File storage | Supabase Storage |
| Forms | React Hook Form |
| Styling | Styled Components |
| Charts | Recharts |
| Dates | date-fns |
| Notifications | react-hot-toast |
| Icons | React Icons |
| Error handling | react-error-boundary |
| Package manager | npm |
| Deployment | Netlify configuration |

## Project Structure

```text
.
├── public/                  # Static images and favicon assets
├── src/
│   ├── App.jsx              # Application providers and route definitions
│   ├── main.jsx             # React entry point and error boundary
│   ├── Navbar.jsx           # Optional standalone navigation component
│   ├── context/             # Dark-mode React context
│   ├── data/                # Demo seed data and a sample data uploader
│   ├── features/
│   │   ├── authentication/  # Login, signup, logout, profile, and auth hooks
│   │   ├── bookings/        # Booking tables, details, filters, and mutations
│   │   ├── cabins/          # Cabin CRUD, table, filters, and mutations
│   │   ├── check-in-out/    # Check-in, check-out, and today's activity
│   │   ├── dashboard/       # Dashboard metrics and charts
│   │   └── settings/        # Hotel settings UI and data hooks
│   ├── hooks/               # Reusable browser and navigation hooks
│   ├── pages/               # Route-level page components
│   ├── services/
│   │   ├── supabase.js      # Supabase client configuration
│   │   ├── apiAuth.js       # Authentication and user profile operations
│   │   ├── apiBookings.js   # Booking queries and mutations
│   │   ├── apiCabins.js     # Cabin queries, CRUD, and uploads
│   │   └── apiSettings.js   # Hotel settings queries and updates
│   ├── styles/              # Global styles and theme values
│   ├── ui/                  # Shared layout, table, form, modal, and control components
│   └── utils/               # Constants, date helpers, formatting, and CSS helpers
├── index.html
├── netlify.toml             # SPA redirect configuration
├── package.json
└── vite.config.js
```

## Prerequisites

- Node.js and npm
- A Supabase project
- Supabase Email/Password authentication enabled
- Supabase database tables and storage buckets described below
- Supabase Row Level Security policies that permit authenticated users to perform the operations exposed by the app

No specific Node.js version is pinned in the repository.

## Supabase Setup

The application expects the following database resources:

### Tables

| Table | Main fields used by the application |
| --- | --- |
| `settings` | `id`, `minBookingLength`, `maxBookingLength`, `maxGuestsPerBooking`, `breakfastPrice` |
| `cabins` | `id`, `name`, `maxCapacity`, `regularPrice`, `discount`, `description`, `image` |
| `guests` | `id`, `fullName`, `email`, `nationality`, `nationalID`, `countryFlag`, `country` |
| `bookings` | `id`, `created_at`, `startDate`, `endDate`, `numNights`, `numGuests`, `cabinPrice`, `extrasPrice`, `totalPrice`, `hasBreakfast`, `observations`, `isPaid`, `status`, `guestId`, `cabinId` |

The `bookings` table should relate `guestId` to `guests.id` and `cabinId` to `cabins.id`. The application uses Supabase nested selects such as:

- `cabins(name)`
- `guests(fullName,email)`
- `cabins(*)`
- `guests(*)`

### Storage buckets

Create these public Storage buckets:

- `cabin-images` - cabin photos
- `avatars` - signed-in user avatars

The demo cabin image paths also reference the `cabin-images` bucket.

### Authentication

Enable email/password authentication and optionally configure Supabase email confirmation. The signup flow creates a user with `fullName` and `avatar` values in `user_metadata`.

Ensure an authenticated session's role resolves to `authenticated` for `getCurrentUser()`. That value is used to decide whether protected routes render.

## Environment Variables

This project currently does **not** read environment variables. The Supabase project URL and public client key are configured directly in [`src/services/supabase.js`](src/services/supabase.js).

Do not add private service-role keys or other server-only secrets to a Vite application. Vite variables exposed to the browser are public by definition.

For a future environment-variable-based setup, the intended client configuration would be:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Then update `src/services/supabase.js` to read `import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_ANON_KEY`. This is not currently implemented, so adding `.env` files alone will not change the app's Supabase connection.

## Installation and Setup

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd the-wild-oasis
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create the required Supabase tables, foreign-key relationships, authentication settings, public storage buckets, and RLS policies.

4. Point the application at that Supabase project. The existing project configuration is in:

   ```text
   src/services/supabase.js
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite.

## Demo Data

The `src/data/` directory contains demo guest, cabin, and booking records. [`src/data/Uploader.jsx`](src/data/Uploader.jsx) is a utility component that can delete and replace demo records in the `guests`, `cabins`, and `bookings` tables.

Use it only against a disposable development database. Its `uploadAll` operation:

1. Deletes bookings.
2. Deletes guests.
3. Deletes cabins.
4. Inserts demo guests and cabins.
5. Inserts bookings with calculated prices and statuses.

The uploader is not connected to a route in the current application.

## Running the Project

### Development

```bash
npm run dev
```

### Production build

```bash
npm run build
```

The generated static files are written to `dist/`.

### Preview production build locally

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Architecture and Workflow

```text
Browser
  ├── React Router routes and protected-route guard
  ├── React Query cache, queries, and mutations
  ├── React Hook Form inputs
  └── Styled Components and global theme
         │
         ▼
Supabase JavaScript client
  ├── Supabase Auth
  ├── Postgres tables
  └── Public Storage buckets
```

Route-level components in `src/pages/` compose feature components. Feature hooks call functions from `src/services/`, while React Query owns loading, caching, mutation state, and invalidation. Mutations update the Supabase database and invalidate active queries so dependent views refresh.

The protected layout is rendered only when `useUser()` confirms a user with role `authenticated`. Unauthenticated users are redirected to `/login`.

The dark-mode provider initializes the preference from local storage or the operating-system color scheme and applies `light-mode` or `dark-mode` to the document root.

## Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/login` | Public | Sign in |
| `/dashboard` | Protected | Hotel dashboard and analytics |
| `/bookings` | Protected | Paginated booking list |
| `/bookings/:bookingId` | Protected | Booking detail and actions |
| `/checkin/:bookingId` | Protected | Check-in workflow |
| `/cabins` | Protected | Cabin list and CRUD workflows |
| `/users` | Protected | Create a new Supabase Auth user |
| `/settings` | Protected | Update hotel settings |
| `/account` | Protected | Update profile and password |

Unknown paths render the not-found page.

## Supabase API Integration

The application uses the Supabase JavaScript SDK directly rather than a separate REST or GraphQL API layer.

Implemented operations include:

- Authentication: sign-up, sign-in, session/user lookup, profile update, password update, avatar upload, and sign-out
- `cabins`: select, insert, update, delete, and cabin-image upload
- `bookings`: paginated/filterable select, detail select, booking creation by demo uploader, update, and delete
- Dashboard queries: recent bookings, recent stays, and today's check-in/check-out activity
- `settings`: select one settings row and update the row with `id = 1`
- `guests`: demo data insert and delete through `Uploader.jsx`

Storage file URLs are constructed from the configured Supabase URL.

## Authentication and Authorization

Supabase Auth provides user sessions and email/password authentication. `useUser()` checks the current session and verifies that the returned user role is `authenticated`.

The React route guard is an interface protection mechanism: it redirects unauthenticated users and prevents them from viewing the protected layout. Data-level security must be enforced separately with Supabase RLS policies. The repository does not implement different application roles or role-based permission checks beyond the authenticated-role check.

Every authenticated user can currently access the protected routes, including account creation and settings, unless restricted by Supabase policies.

## Deployment

### Netlify

The repository includes [`netlify.toml`](netlify.toml), which redirects all routes to `/index.html` for React Router's browser-history routing:

```toml
[[redirects]]
from="/*"
to="/index.html"
status=200
```

To deploy:

1. Build the project:

   ```bash
   npm run build
   ```

2. Deploy the `dist/` directory through Netlify.
3. Configure the Supabase project URL, allowed authentication origins, public database policies, and public Storage policies.
4. Configure the Netlify SPA redirect automatically using the included `netlify.toml`.

The same static build can also be hosted on another SPA-capable provider, provided unknown routes are rewritten to `index.html`.

## Future Improvements

- Move Supabase configuration to Vite environment variables
- Add automated unit and integration tests
- Implement role-based authorization and route-level permission boundaries
- Expand demo uploader controls or move seeding into a documented Supabase migration
- Improve mobile navigation behavior and accessibility
- Add pagination or server-side filtering for cabin and guest data where needed
- Add bundle splitting to reduce the initial JavaScript payload
- Add database migrations and seed scripts for reproducible setup
