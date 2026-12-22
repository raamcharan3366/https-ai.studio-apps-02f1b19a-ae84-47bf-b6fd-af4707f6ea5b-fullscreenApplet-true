# ZapLink Proguard Rules for Release Android App Bundle (.aab)

# 1. Preserve JavaScript Interface methods used in WebView ad interception
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# 2. Preserve ZapLink JavaScript Bridge class
-keep class com.zaplink.core.interceptor.ZapLinkAdInterceptor$* { *; }
-keepclassmembers class com.zaplink.core.interceptor.ZapLinkAdInterceptor {
    public void onAdPurged(java.lang.String);
}

# 3. Preserve Coroutines internal components
-keepnames class kotlinx.coroutines.internal.MainDispatcherFactory { *; }
-keepnames class kotlinx.coroutines.CoroutineExceptionHandler { *; }
-keepclassmembernames class kotlinx.coroutines.** {
    volatile <fields>;
}

# 4. Preserve Data models (Peer Opinions)
-keep class com.zaplink.core.browser.PeerOpinion { *; }
