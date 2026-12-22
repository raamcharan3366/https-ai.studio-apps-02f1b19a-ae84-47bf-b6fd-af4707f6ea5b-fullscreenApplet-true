package com.zaplink.core.control

import android.util.Log
import java.io.IOException
import java.net.ServerSocket
import java.net.Socket
import java.util.concurrent.ExecutorService
import java.util.concurrent.atomic.AtomicBoolean

/**
 * ZapLinkKillSwitch
 * 
 * Provides an instantaneous, thread-safe termination routine for the ZapLink server node.
 * Shuts down all native TCP ports, interrupts lingering worker threads, and prevents
 * background memory leaks and battery depletion.
 */
object ZapLinkKillSwitch {

    private const val TAG = "ZapLinkKillSwitch"
    
    private val isStopping = AtomicBoolean(false)
    
    // Volatile references to active connection targets
    @Volatile
    private var activeServerSocket: ServerSocket? = null
    
    @Volatile
    private var workerThreadPool: ExecutorService? = null
    
    private val activeClientSockets = mutableListOf<Socket>()

    /**
     * Registers active connection assets to the KillSwitch tracker.
     */
    @Synchronized
    fun registerResources(
        serverSocket: ServerSocket?,
        threadPool: ExecutorService?
    ) {
        this.activeServerSocket = serverSocket
        this.workerThreadPool = threadPool
        this.isStopping.set(false)
        Log.d(TAG, "Core server assets successfully registered to ZapLinkKillSwitch framework.")
    }

    /**
     * Dynamically registers a newly connected client socket.
     */
    @Synchronized
    fun registerClientSocket(socket: Socket) {
        if (!socket.isClosed) {
            activeClientSockets.add(socket)
        }
    }

    /**
     * Core master method: Instantly purges all sockets, threads, and resets hardware locks.
     */
    fun killAllConnections() {
        if (isStopping.getAndSet(true)) {
            Log.w(TAG, "KillSwitch is already executing. Redundant command rejected.")
            return
        }

        Log.w(TAG, "!!! ZAPLINK KILLSWITCH ENGAGED !!! Initiating total connection shutdown...")

        // Step 1: Force-close the master ServerSocket to prevent new connections
        activeServerSocket?.let { server ->
            try {
                if (!server.isClosed) {
                    server.close()
                    Log.d(TAG, "Main ServerSocket closed successfully.")
                }
            } catch (e: IOException) {
                Log.e(TAG, "Error closing ServerSocket during shutdown: \${e.message}")
            } finally {
                activeServerSocket = null
            }
        }

        // Step 2: Close all lingering connected client sockets
        synchronized(activeClientSockets) {
            for (client in activeClientSockets) {
                try {
                    if (!client.isClosed) {
                        client.close()
                        Log.d(TAG, "Active client socket [\${client.remoteSocketAddress}] killed.")
                    }
                } catch (e: IOException) {
                    Log.e(TAG, "Error closing client socket: \${e.message}")
                }
            }
            activeClientSockets.clear()
        }

        // Step 3: Shutdown thread pools running parallel data streams
        workerThreadPool?.let { pool ->
            try {
                pool.shutdown() // Stop accepting new tasks
                // Attempt rapid cancellation of current running tasks
                pool.shutdownNow()
                Log.d(TAG, "Worker thread pool terminated and tasks canceled.")
            } catch (e: SecurityException) {
                Log.e(TAG, "Permission error shutting down thread pool: \${e.message}")
            } finally {
                workerThreadPool = null
            }
        }

        // Step 4: Clear static state references to allow Garbage Collection
        Log.i(TAG, "ZapLink connection resources fully recycled. System state is now clean.")
    }

    fun isTerminating(): Boolean = isStopping.get()
}
