# Deployment & Integration Guide

## 1. Deployment to GitHub & Vercel

### GitHub Setup
1. Create a new repository on [GitHub](https://github.com).
2. Initialize your local project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Link to GitHub:
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment
1. Go to [Vercel](https://vercel.com) and sign in with GitHub.
2. Click **Add New** > **Project**.
3. Import your repository.
4. Vercel will automatically detect Vite. Click **Deploy**.
5. Your app will be live at `https://your-repo-name.vercel.app`.

---

## 2. Integrating Supabase (Backend)

To move from `localStorage` to a real database:

### Step 1: Setup Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Create a table named `providers` with columns:
   - `id` (uuid, primary key)
   - `name` (text)
   - `category` (text)
   - `phone` (text)
   - `area` (text)
   - `experience` (int)
   - `description` (text)
   - `is_featured` (boolean)
   - `created_at` (timestamp)

### Step 2: Install Client
```bash
npm install @supabase/supabase-js
```

### Step 3: Initialize Client
Create `src/lib/supabase.ts`:
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

### Step 4: Update Hooks
Replace `useLocalStorage` logic in `Listing.tsx` and `Register.tsx` with Supabase queries:

**Fetching:**
```typescript
const { data, error } = await supabase.from('providers').select('*')
```

**Inserting:**
```typescript
const { error } = await supabase.from('providers').insert([newProvider])
```

---

## 3. Admin Security Note
The current admin password is `admin123`. For a real app, use Supabase Auth to manage users and roles properly.
