# BUZZDOOR CRM setup
All settings go in **config.js**. Use Google Sheets OR Supabase, not both.

## Option A: Google Sheets (easiest)
1. New Google Sheet > Extensions > Apps Script.
2. Paste everything from `google-apps-script.gs`, then save.
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
4. Paste the web app URL into `sheetUrl`.

## Option B: Supabase
1. Create a project, open **SQL Editor**, paste this and press Run:
```sql
create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  team_size text not null check (char_length(team_size) <= 30),
  mobile text not null check (char_length(mobile) between 10 and 16),
  email text not null check (char_length(email) <= 100),
  business_name text check (char_length(business_name) <= 80),
  contact_name text check (char_length(contact_name) <= 80),
  business_type text not null check (char_length(business_type) <= 80),
  lead_source text check (char_length(lead_source) <= 100),
  campaign text check (char_length(campaign) <= 100)
);
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;
create policy "website can add leads" on public.leads for insert to anon with check (true);
```
2. Copy the **Project URL** into `supabaseUrl` and the **publishable key** into `supabaseKey`.
3. Leave `sheetUrl` empty. View leads in Table Editor.

Visitors can add leads but cannot read them. This form has only basic spam protection.

## Meta Pixel
It goes on the **website**, not in the Sheet or database.
1. Meta Events Manager > connect a **Web** data source > copy the Pixel (dataset) ID.
2. Paste it into `pixelId`. Both pages use it.
3. Keep automatic advanced matching off.
4. After publishing, check the **Test events** tab: PageView, ViewContent, Contact, and Lead (only after a lead is saved).

## Publish
Replace `https://www.example.com` in index.html, get-started.html, robots.txt and sitemap.xml, then drag the folder to https://app.netlify.com/drop

## Already set up before the Business name field?
- Google Sheets: paste the new script, then Deploy > Manage deployments > Edit > Version: New version > Deploy. Type `Business Name` in cell H1.
- Supabase: run `alter table public.leads add column business_name text check (char_length(business_name) <= 80);`

## Already set up before the Name question?
- Google Sheets: paste the new script, deploy a **New version**, and type `Name` in cell I1.
- Supabase: run `alter table public.leads add column contact_name text check (char_length(contact_name) <= 80);`
