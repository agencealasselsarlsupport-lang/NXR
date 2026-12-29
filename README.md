# NADIR × RAYU — Watch Party (جاهز للنشر على Vercel)

## طريقة النشر على Vercel في دقيقتين
1. فك الضغط على هاد الملف (`nadir-x-rayu-vercel.zip`).
2. ارفع المجلد على **GitHub** (مستودع جديد) أو استعمل أداة **Vercel CLI** (`npx vercel`).
3. في موقع **Vercel**: اضغط **Add New → Project** واختر المستودع ديالك.
4. تأكد أن **Framework Preset** هو `Vite` واضغط **Deploy**.

## علاش YouTube كيخدم هنا بلا Error 153؟
تمت إضافة `Referrer-Policy: strict-origin-when-cross-origin` في ملف `vercel.json` وملف `index.html` ووسم `iframe` مع `youtube-nocookie.com`.

## إصلاح خطأ Supabase (`ERROR: 42710`)
إلا بغيتي تستعمل Supabase، نفّذ محتوى `supabase/schema.sql` — فيه `drop policy if exists` قبل كل `create policy`.
