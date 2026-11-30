# 4hab AI

مساعد ذكاء اصطناعي بواجهة عربية، مبني بـ Next.js وTypeScript.

## المميزات
- محادثات بالعربية (ولغات أخرى) مع ردود من Gemini وبحث جوجل مفعّل
- توليد صور وبحث عن صور حقيقية من Wikimedia Commons
- تسجيل دخول وحفظ المحادثات على Supabase
- إدخال وإخراج صوتي عبر المتصفح

## التشغيل
```bash
npm install
cp .env.example .env.local   # واملأ القيم
npm run dev
```

## المتغيرات (Vercel -> Settings -> Environment Variables)
| الاسم | الوصف |
|---|---|
| `GEMINI_API_KEY` | مفتاح Gemini (سري، في السيرفر فقط) |
| `GEMINI_MODELS` | اختياري، موديلات مفصولة بفاصلة |
| `NEXT_PUBLIC_SUPABASE_URL` | رابط مشروع Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | مفتاح anon العام |

## قاعدة البيانات
شغّل ملف `supabase/schema.sql` مرة واحدة في Supabase (SQL Editor). بينشئ جدول `chats` مع سياسات RLS بحيث كل مستخدم يشوف محادثاته فقط.

## ملاحظة أمان
لا تضع أي مفاتيح في الكود أو في المستودع.
