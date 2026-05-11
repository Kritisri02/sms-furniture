# S.M.S Furniture - E-Commerce Website

Premium Furniture Store & Authorized Sleepwell Showroom, Kanpur

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Supabase** (Database + Auth + Storage)
- **Razorpay** (Payments)
- **Zustand** (Cart State)
- **Vercel** (Hosting)

---

## Setup Instructions

### 1. Supabase Setup
1. Go to [supabase.com](https://supabase.com) → Create new project
2. Go to **SQL Editor** → Run the contents of `supabase-schema.sql`
3. Go to **Storage** → Create a bucket named `product-images` (set to Public)
4. Go to **Authentication** → Create a user with email: `smsfurniture1969@gmail.com`
5. Copy your **Project URL** and **Anon Key** from Settings → API

### 2. Razorpay Setup
1. Go to [razorpay.com](https://razorpay.com) → Create account
2. Go to Settings → API Keys → Generate Key
3. Copy **Key ID** and **Key Secret**

### 3. Environment Variables
Fill in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Admin Panel
Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
Login with the Supabase auth credentials you created.

### 6. Deploy to Vercel
```bash
npm install -g vercel
vercel
```
Add all environment variables in Vercel dashboard.

---

## Pages
| Page | URL |
|------|-----|
| Home | `/` |
| Products | `/products` |
| Product Detail | `/products/[id]` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| Order Tracking | `/orders/[id]` |
| Services | `/services` |
| About | `/about` |
| Contact | `/contact` |
| Admin Login | `/admin/login` |
| Admin Dashboard | `/admin` |
| Admin Products | `/admin/products` |
| Admin Orders | `/admin/orders` |
