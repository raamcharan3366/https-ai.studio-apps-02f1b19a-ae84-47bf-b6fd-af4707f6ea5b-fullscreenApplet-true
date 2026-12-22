package com.zaplink.core.interceptor

import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.util.Log

/**
 * ZapLinkAdInterceptor
 * 
 * Provides an elite-grade JavaScript injection interface designed to run inside User B's
 * companion web browsing components. 
 *
 * FILTERING POLICY:
 * 1. Blocks ALL video ads, pre-rolls, floating video popups, outstream overlays, and intrusive popups.
 * 2. Allows ONLY clean, static, non-intrusive banner ads on working sites to preserve bandwidth without breaking layouts.
 */
class ZapLinkAdInterceptor(private val webView: WebView) {

    companion object {
        private const val TAG = "ZapLinkAdInterceptor"
        const val INTERFACE_NAME = "ZapLinkJSBridge"

        // JavaScript snippet executing layout-level ad filtration
        val INJECTION_SCRIPT = """
            (function() {
                function purgeIntrusiveAds() {
                    // 1. Heavy video ads, video overlays, pre-roll wrappers, and outstream players
                    const videoAdSelectors = [
                        'video[src*="ad"]',
                        'video[class*="ad-"]',
                        '.video-ads',
                        '.ytp-ad-module',
                        '.video-ad-container',
                        '[id*="video-ad"]',
                        'div[class*="outstream"]',
                        'div[id*="outstream"]',
                        '.interstitial-ad',
                        '.popup-ad',
                        '.overlay-ad',
                        'iframe[src*="doubleclick.net/pagead/ads"]',
                        'iframe[src*="youtube.com/embed"][src*="ad"]',
                        '[class*="floating-ad"]',
                        '[class*="sticky-ad"]'
                    ].join(',');

                    const heavyTargets = document.querySelectorAll(videoAdSelectors);
                    let removedVideoCount = 0;
                    
                    heavyTargets.forEach(el => {
                        // Whitelist rule: Preserve clean, static standard banner containers (e.g. .banner-ad, .static-banner)
                        const isStaticBanner = el.classList.contains('static-banner') || 
                                               (el.classList.contains('banner-ad') && !el.querySelector('video') && !el.classList.contains('video-ad'));

                        if (!isStaticBanner && el.parentNode) {
                            el.parentNode.removeChild(el);
                            removedVideoCount++;
                        }
                    });

                    // 2. Scan generic iframes that load external video networks
                    const iframes = document.querySelectorAll('iframe');
                    iframes.forEach(frame => {
                        const src = (frame.src || '').toLowerCase();
                        if (src.includes('video-ad') || src.includes('preroll') || src.includes('vpaid') || src.includes('vast')) {
                            if (frame.parentNode) {
                                frame.parentNode.removeChild(frame);
                                removedVideoCount++;
                            }
                        }
                    });
                    
                    if (removedVideoCount > 0) {
                        console.log('ZapLinkJSBridge: Purged ' + removedVideoCount + ' intrusive video/popup ads (static banners preserved).');
                        if (window.ZapLinkJSBridge && typeof window.ZapLinkJSBridge.onElementsPurged === 'function') {
                            window.ZapLinkJSBridge.onElementsPurged(removedVideoCount);
                        }
                    }
                }

                // Run immediately on DOM lifecycle milestones
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', purgeIntrusiveAds);
                } else {
                    purgeIntrusiveAds();
                }

                // MutationObserver for active stream dynamics
                const observer = new MutationObserver(() => {
                    purgeIntrusiveAds();
                });

                observer.observe(document.documentElement, {
                    childList: true,
                    subtree: true
                });
                
                console.log('ZapLinkJSBridge: Ad-Filter Active: Video Ads Blocked, Only Static Banners Permitted.');
            })();
        """.trimIndent()
    }

    /**
     * Injects the optimized script directly into the WebView context.
     * Should be called on PageStarted, PageFinished, and onProgressChanged 
     * to guarantee presence before video ad engines initialize.
     */
    fun injectCleanScript() {
        webView.post {
            try {
                webView.evaluateJavascript("javascript:$INJECTION_SCRIPT", null)
                Log.d(TAG, "Successfully injected WebView video-ad purge script (Banner ads allowed).")
            } catch (e: Exception) {
                Log.e(TAG, "Error injecting ad-purger JavaScript: \${e.message}", e)
            }
        }
    }

    /**
     * Receives event callbacks from the WebView's JavaScript context.
     */
    @JavascriptInterface
    fun onElementsPurged(count: Int) {
        Log.i(TAG, "JS Bridge Callback: Purged \$count intrusive video/popup ad elements on current webpage.")
    }
}
