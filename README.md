# الإشراف التربوي — مشروع المصدر (v43 / 1.0.33)

تطبيق أندرويد مبني بـ **Capacitor 7** مع واجهة ويب **React + PWA** تعمل دون إنترنت.
هذا المشروع هو نسخة قابلة للبناء من التطبيق المرفوع (APK v43 «مباشرة»).

| | |
|---|---|
| معرّف الحزمة | `com.school.admin` |
| versionCode | 43 |
| versionName | 1.0.33 |
| minSdk / targetSdk | 24 / 35 |
| اللغة | عربي / فرنسي (RTL) |

---

## بنية المشروع

```
www/                          واجهة التطبيق الكاملة (بناء React + PWA)
  index.html                  صفحة البداية
  assets/                     ملفات JS/CSS المبنية (200+ ملف)
  pdfjs/  library/  icons/    موارد إضافية
  manifest.webmanifest  sw.js  ملف PWA والعمل دون إنترنت
capacitor.config.json         إعدادات Capacitor (appId, appName, webDir=www)
package.json                  التبعيات (Capacitor + ملحقاته)
android/                      مشروع أندرويد (Gradle)
  app/src/main/AndroidManifest.xml
  app/src/main/java/com/school/admin/MainActivity.java
  app/src/main/java/com/school/admin/EmailComposerPlugin.java
  app/src/main/res/           الأيقونات، شاشة البداية، الثيم، النصوص
.github/workflows/build-apk.yml   بناء APK تلقائياً على GitHub Actions
```

### الملحقات المستخدمة
- `@capacitor/app` — أحداث التطبيق (الرجوع، الحالة)
- `@capacitor/filesystem` — قراءة/كتابة الملفات (النسخ الاحتياطي والتصدير)
- `@capacitor/share` — مشاركة الملفات
- `@capacitor/splash-screen` — شاشة البداية
- `@capacitor-mlkit/barcode-scanning` — مسح الرموز بالكاميرا (بطاقات/أكواد QR)
- `EmailComposerPlugin.java` — ملحق خاص: فتح تطبيق البريد وإرسال ملف JSON كمرفق

> ملاحظة: ملحق الدفع `PlayBillingPlugin` غير مضمّن في نسخة «مباشرة»؛
> الكود يحاول تسجيله إن وُجد ولا يتوقف إن لم يوجد.

---

## التعديل

- **نصوص / واجهة / منطق التطبيق:** كل شيء داخل `www/`. ملفات `www/assets/*.js` هي ملفات البناء
  (مصغّرة minified)، لذا عدّل النصوص بحرص أو أضف تعديلاتك عبر ملف JS إضافي يُحمَّل في `index.html`.
- **اسم التطبيق:** `android/app/src/main/res/values/strings.xml`
- **الأيقونة وشاشة البداية:** `android/app/src/main/res/mipmap-*/` و `drawable/splash.png`
- **الصلاحيات:** `android/app/src/main/AndroidManifest.xml`
- **إضافة/تعديل ملحق:** `package.json` ثم `npx cap sync android`

---

## البناء محلياً

المتطلبات: Node.js 20+، JDK **21**، Android SDK (platform 35 + build-tools 35.0.0).

```bash
npm install
npx cap sync android
cd android
./gradlew assembleDebug
```

الناتج:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

ملفات المشروع الحالي مضبوطة على `buildToolsVersion 35.0.0` في `android/build.gradle`.

---

## الرفع إلى GitHub

1. أنشئ مستودعاً جديداً على github.com (مثلاً `alishraf-tarbawi`).
2. من صفحة المستودع: **uploading an existing file** ثم اسحب محتويات هذا المجلد
   (أو استخدم الطرفية):

```bash
cd alishraf-tarbawi
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<USERNAME>/alishraf-tarbawi.git
git push -u origin main
```

3. بعد كل `push` سيبني GitHub Actions ملف APK تلقائياً:
   تبويب **Actions** ← **Build APK** ← **Artifacts** ← نزّل `alishraf-tarbawi-debug-apk`.

---

## ملاحظات

- البناء أعلاه ينتج APK بتوقيع debug (للتجربة). للنشر على Google Play أنشئ مفتاح توقيع خاصاً
  وأضف `signingConfigs` في `android/app/build.gradle`.
- كلمة المرور / بيانات الحساب أو أي مفاتيح: لا تضعها في المستودع (استخدم GitHub Secrets).
