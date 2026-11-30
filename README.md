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

## حدود Gemini المجانية
على الخطة المجانية لها حدود، وده مش عطل في الكود:
- `gemini-3.8-flash`: حوالي 5 طلبات في الدقيقة و20 طلب في اليوم
- `gemini-3.5-flash-lite`: حوالي 10 طلبات في الدقيقة و500 طلب في اليوم

القيمة المقترحة في Vercel: `GEMINI_MODELS=gemini-3.5-flash-lite`. الحد اليومي بيتجدد منتصف الليل بتوقيت المحيط الهادئ. لو ظهرت رسالة "وصلنا للحد" فده السبب. للاستخدام الأكبر فعّل الدفع (Tier 1) في Google AI Studio. الأرقام من وثائق Google وقت الكتابة وممكن تتغير.
