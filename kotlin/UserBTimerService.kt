package com.zaplink.core.service

import android.app.Service
import android.content.Intent
import android.os.Binder
import android.os.IBinder
import android.util.Log
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.rewardedinterstitial.RewardedInterstitialAd
import com.google.android.gms.ads.rewardedinterstitial.RewardedInterstitialAdLoadCallback
import com.zaplink.core.tunnel.ZapLinkDataTunnel
import kotlinx.coroutines.*
import java.util.concurrent.atomic.AtomicBoolean

/**
 * UserBTimerService
 * 
 * Manages the mandatory 20-minute connection countdown loop for User B (Client Node).
 * When the 20-minute timer expires, User B's P2P data stream is halted immediately
 * and a full-screen Video Ad (Rewarded / Video Interstitial) MUST be played to completion
 * before data transmission is unlocked for the next 20-minute interval.
 */
class UserBTimerService : Service() {

    private val binder = TimerServiceBinder()
    private val serviceJob = SupervisorJob()
    private val serviceScope = CoroutineScope(Dispatchers.Default + serviceJob)
    
    private var countdownJob: Job? = null
    private val isPaused = AtomicBoolean(false)
    private val remainingSeconds = AtomicBoolean(LIMIT_SECONDS)

    // Listener interface for Activity context to display User B's 20-minute Video Ad
    interface VideoAdTriggerListener {
        fun onShow20MinVideoAd(onVideoCompleted: () -> Unit)
    }

    private var videoAdTriggerListener: VideoAdTriggerListener? = null

    companion object {
        private const val TAG = "UserBTimerService"
        private const val LIMIT_SECONDS = 20 * 60 // 20 Minutes (1200s)
    }

    inner class TimerServiceBinder : Binder() {
        fun getService(): UserBTimerService = this@UserBTimerService
    }

    override fun onBind(intent: Intent?): IBinder {
        Log.d(TAG, "Service Bound for User B Session")
        return binder
    }

    fun setVideoAdTriggerListener(listener: VideoAdTriggerListener) {
        this.videoAdTriggerListener = listener
    }

    /**
     * Starts the 20-minute structured countdown loop.
     */
    fun startCountdown() {
        countdownJob?.cancel()
        remainingSeconds.set(LIMIT_SECONDS)
        isPaused.set(false)

        countdownJob = serviceScope.launch {
            while (remainingSeconds.get() > 0) {
                delay(1000L)
                if (!isPaused.get()) {
                    val currentRemaining = remainingSeconds.decrementAndGet()
                    if (currentRemaining % 60 == 0 || currentRemaining <= 10) {
                        Log.d(TAG, "User B Data Stream Countdown: \${currentRemaining / 60}m \${currentRemaining % 60}s remaining before next Video Ad.")
                    }
                }
            }
            
            // Countdown reached 20 minutes! Lock stream and present mandatory Video Ad
            on20MinuteTimerExpired()
        }
    }

    /**
     * Halts connection flows and commands User B's UI to render the mandatory Video Ad.
     */
    private suspend fun on20MinuteTimerExpired() {
        Log.w(TAG, "User B 20-minute usage cycle reached! Pausing P2P data stream for mandatory Video Ad...")
        
        // Step 1: Forcefully pause data tunnel transmission
        ZapLinkDataTunnel.pauseTransmission()
        isPaused.set(true)

        // Step 2: Switch context to Main Thread to trigger the full-screen Video Ad
        withContext(Dispatchers.Main) {
            val listener = videoAdTriggerListener
            if (listener != null) {
                listener.onShow20MinVideoAd {
                    // Callback invoked ONLY once Video Ad is fully watched and completed
                    resumeDataStream()
                }
            } else {
                Log.e(TAG, "No active VideoAdTriggerListener registered! Force resuming safety fallback...")
                resumeDataStream()
            }
        }
    }

    /**
     * Resumes the peer-to-peer data tunnel and resets the 20-minute countdown for User B.
     */
    private fun resumeDataStream() {
        Log.i(TAG, "User B 20-minute Video Ad completed. Resuming data tunnel and resetting 20-minute timer.")
        ZapLinkDataTunnel.resumeTransmission()
        startCountdown() // Restart the 20-minute cycle for User B
    }

    fun getRemainingTime(): Int = remainingSeconds.get()

    override fun onDestroy() {
        super.onDestroy()
        serviceJob.cancel() // Cancel all active coroutines safely
        Log.d(TAG, "User B Timer Service Destroyed")
    }
}
