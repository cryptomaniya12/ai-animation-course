# AI Kahani Studio — Custom Course Selling Website

A complete, free-to-host **AI Cartoon Emotional Video Course** website built with **Next.js + Tailwind CSS + Supabase (Email Sign-Up/Login) + Razorpay (UPI/Cards Payment Gateway)**.

## Features
- **High-Converting Landing Page**: Hinglish + English copy tailored for Instagram Reels creators.
- **Email Sign-Up & Login (`/auth`)**: Powered by Supabase Auth (plus instant local Demo Mode when keys aren't set yet).
- **Razorpay Payment Gateway (`/checkout`)**: UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, and Netbanking with server-side HMAC-SHA256 verification.
- **Course Dashboard (`/dashboard`)**: Lesson 1 Free Preview for everyone, full course unlock after payment, progress bar, and downloadable resources.

---

## Free Live Launch Setup (100% Free Hosting)

### Step 1: Supabase Setup (Free Email Auth & Database)
1. [Supabase.com](https://supabase.com) par free account banayein aur ek **New Project** create karein.
2. **SQL Editor** mein jaakar `supabase-schema.sql` ka code paste karke **Run** karein.
3. **Project Settings -> API** se `Project URL`, `anon public key`, aur `service_role key` copy karein.

### Step 2: Razorpay Setup (Free Payment Gateway)
1. [Razorpay.com](https://razorpay.com) par free account banayein (PAN + Bank Account KYC complete karein).
2. **Account & Settings -> API Keys** se `Key ID` aur `Key Secret` generate karein.

### Step 3: `.env.local` File Banayein
`.env.example` ko copy karke `.env.local` banayein aur apni keys daalein:
```bash
cp .env.example .env.local
```

### Step 4: Apne Course Videos & Price Update Karein
`src/data/course.ts` file open karke:
- Apna **Course Price**, **Brand Name**, aur **Unlisted YouTube / Bunny.net Video URLs** update karein.

### Step 5: Vercel Par Free Host Karein
1. Code ko GitHub par push karein.
2. [Vercel.com](https://vercel.com) par login karke GitHub repo import karein.
3. Vercel **Environment Variables** mein `.env.local` ki saari keys daalein aur **Deploy** par click karein!
4. Aapko free `https://your-site.vercel.app` link mil jayega — isse apne Instagram bio mein lagayein!
