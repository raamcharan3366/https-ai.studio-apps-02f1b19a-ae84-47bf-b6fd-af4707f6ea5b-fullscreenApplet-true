package com.zaplink.core.security

import android.content.Context
import android.telephony.TelephonyManager
import android.util.Log

/**
 * BorderLockValidator
 * 
 * High-security validator that queries the physical SIM slot hardware MCC (Mobile Country Code).
 * This acts as a spatial lock to prevent illegal international data forwarding, validating
 * that the peer and local device operate within the same physical territory or telecom carrier constraints.
 */
object BorderLockValidator {

    private const val TAG = "BorderLockValidator"

    /**
     * Fetches the Mobile Country Code (MCC) from the primary active hardware SIM slot.
     * Returns empty string if SIM slot is empty or unavailable.
     */
    fun getHardwareMCC(context: Context): String {
        return try {
            val telephonyManager = context.getSystemService(Context.TELEPHONY_SERVICE) as? TelephonyManager
            if (telephonyManager == null) {
                Log.e(TAG, "TelephonyManager service unavailable on this hardware device.")
                return ""
            }

            // Check primary SIM state
            val simState = telephonyManager.simState
            if (simState != TelephonyManager.SIM_STATE_READY) {
                Log.w(TAG, "Physical SIM card state not ready. Current State ID: \$simState")
                // Return fallback based on network tower country code as secondary physical location fallback
                return getNetworkMCCFallback(telephonyManager)
            }

            // Fetch SIM Operator info (numeric MCC + MNC)
            val simOperator = telephonyManager.simOperator // E.g., "310410" where "310" is the MCC
            if (!simOperator.isNullOrEmpty() && simOperator.length >= 3) {
                val mcc = simOperator.substring(0, 3)
                Log.d(TAG, "SIM Hardware MCC resolved successfully: \$mcc")
                mcc
            } else {
                getNetworkMCCFallback(telephonyManager)
            }
        } catch (e: SecurityException) {
            Log.e(TAG, "Security Permission READ_PHONE_STATE missing: \${e.message}")
            ""
        } catch (e: Exception) {
            Log.e(TAG, "Unexpected error fetching SIM country details: \${e.message}", e)
            ""
        }
    }

    /**
     * Fallback lookup based on active cell towers if SIM operator detail is empty or failing.
     */
    private fun getNetworkMCCFallback(telephonyManager: TelephonyManager): String {
        val networkOperator = telephonyManager.networkOperator
        return if (!networkOperator.isNullOrEmpty() && networkOperator.length >= 3) {
            val mcc = networkOperator.substring(0, 3)
            Log.i(TAG, "Resolved fallback Network Operator MCC: \$mcc")
            mcc
        } else {
            Log.w(TAG, "Unable to resolve any cellular country coordinates. SIM/Network Operator empty.")
            ""
        }
    }

    /**
     * Validates that the client node's asserted MCC exactly matches the host's physical hardware MCC.
     * Prevents global proxying and enforces local workspace sharing guidelines.
     */
    fun validateConnection(context: Context, clientMCC: String): Boolean {
        if (clientMCC.isEmpty()) {
            Log.e(TAG, "Validation failed: Client provided empty MCC credentials.")
            return false
        }

        val hostMCC = getHardwareMCC(context)
        if (hostMCC.isEmpty()) {
            Log.e(TAG, "Validation failed: Host SIM slot is unresponsive or unauthorized.")
            return false
        }

        val isValid = (hostMCC == clientMCC)
        if (isValid) {
            Log.i(TAG, "BorderLock Passed: Host MCC (\$hostMCC) matches Client MCC (\$clientMCC). Tunnel authorized.")
        } else {
            Log.w(TAG, "BorderLock Violation! Host MCC (\$hostMCC) does not match Client MCC (\$clientMCC). Terminating connection.")
        }
        return isValid
    }
}
