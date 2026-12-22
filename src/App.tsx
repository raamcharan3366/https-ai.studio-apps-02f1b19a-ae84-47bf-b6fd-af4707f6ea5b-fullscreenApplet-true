import React, { useState, useEffect, useRef, FormEvent } from "react";
import { 
  Code, 
  Copy, 
  Check, 
  Activity, 
  FileCode, 
  ShieldCheck, 
  Trash2, 
  Play, 
  Square, 
  Radio, 
  Timer, 
  ChevronRight, 
  Smartphone, 
  Wifi, 
  RefreshCw, 
  AlertTriangle, 
  Lock, 
  Unlock, 
  Info,
  BookOpen,
  Settings,
  HelpCircle,
  Video,
  PlayCircle,
  Volume2,
  Gauge,
  LayoutDashboard,
  Layers,
  Cpu,
  Globe,
  ArrowRight,
  Shield,
  Star,
  ThumbsUp,
  MessageSquare,
  Send,
  Share2,
  Compass,
  ExternalLink,
  Search,
  Bookmark,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Filter,
  Eye,
  SlidersHorizontal
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { KOTLIN_FILES, KotlinFile } from "./data/kotlinCode";

export interface PeerOpinionItem {
  id: string;
  peerId: string;
  domain: string;
  rating: number;
  tag: string;
  comment: string;
  timestamp: string;
  upvotes: number;
  hasUpvoted?: boolean;
}

export interface WebSiteMock {
  url: string;
  domain: string;
  title: string;
  category: string;
  summary: string;
  paragraphs: string[];
  hasVideoAd: boolean;
  videoAdTitle: string;
  videoAdSavedMB: number;
  staticBannerTitle: string;
  staticBannerBrand: string;
  safetyRating: string;
  speedScore: number;
}

const MOCK_WEBSITES: Record<string, WebSiteMock> = {
  "https://news.technet.org/p2p-mesh": {
    url: "https://news.technet.org/p2p-mesh",
    domain: "news.technet.org",
    title: "Next-Gen Decentralized Wireless: P2P Mesh Architectures",
    category: "Technology & Networking",
    summary: "How modern mobile peer-to-peer data sharing protocols are eliminating single points of network failure.",
    paragraphs: [
      "Peer-to-peer mobile tunnels leverage high-frequency Wi-Fi Direct and local hotspot architectures to relay high-speed internet between trusted device clusters without costly cellular roaming.",
      "By isolating SIM MCC hardware codes, nodes ensure boundary compliance while cutting carrier relay latency down by 40%."
    ],
    hasVideoAd: true,
    videoAdTitle: "Autoplay 4K Video Ad: Cloud Gaming Platform",
    videoAdSavedMB: 5.2,
    staticBannerTitle: "Sponsored: Ultra-Low Latency Edge Cloud Hosting",
    staticBannerBrand: "EdgeScale Systems",
    safetyRating: "Verified Safe (MCC Validated)",
    speedScore: 98
  },
  "https://streamhub.media/tech-summit": {
    url: "https://streamhub.media/tech-summit",
    domain: "streamhub.media",
    title: "Global Tech Summit 2026: Live Highlights & Android Keynote",
    category: "Media & Streaming",
    summary: "Catch the recap of the Android 15 developer sessions and hardware boundary protection APIs.",
    paragraphs: [
      "Developers were introduced to streamlined WebView JS injection bridges and strict background foreground-service lifecycle management.",
      "ZapLink's dynamic interception algorithms allow clean article reading while stripping out uninvited outstream video advertisements."
    ],
    hasVideoAd: true,
    videoAdTitle: "1080p Pre-roll Video Commercial (60s Unskippable)",
    videoAdSavedMB: 14.6,
    staticBannerTitle: "Host Provider: Fast P2P Data Hub",
    staticBannerBrand: "ZapLink Core",
    safetyRating: "Heavy Ads Purged",
    speedScore: 94
  },
  "https://devdocs.io/android/webview": {
    url: "https://devdocs.io/android/webview",
    domain: "devdocs.io",
    title: "Android WebView & JS Bridge Security Guide",
    category: "Developer Documentation",
    summary: "Comprehensive guide for implementing JavascriptInterface and shouldInterceptRequest on modern Android SDKs.",
    paragraphs: [
      "When integrating web content into containerized mobile workflows, MutationObserver scripts ensure rapid DOM manipulation before intrusive scripts consume memory.",
      "Network-level filtering via WebResourceResponse provides an additional layer of data economy by rejecting large media streams before headers resolve."
    ],
    hasVideoAd: false,
    videoAdTitle: "",
    videoAdSavedMB: 0,
    staticBannerTitle: "Developer Tooling: Android SDK 34 Companion Suite",
    staticBannerBrand: "DevTools Pro",
    safetyRating: "Ultra Clean",
    speedScore: 99
  },
  "https://wiki.org/p2p-computing": {
    url: "https://wiki.org/p2p-computing",
    domain: "wiki.org",
    title: "Peer-to-Peer Computing & Decentralized Routing",
    category: "Open Encyclopedia",
    summary: "Theoretical foundations of decentralized data exchange and cryptographic socket validation.",
    paragraphs: [
      "In a P2P network, each node acts as both a supplier and consumer of resources, in contrast to the traditional centralized client-server model.",
      "Mesh topologies dynamically adapt to peer departures through heartbeat health checks and atomic kill switches."
    ],
    hasVideoAd: false,
    videoAdTitle: "",
    videoAdSavedMB: 0,
    staticBannerTitle: "Open Knowledge Foundation: Support Decentralized Web",
    staticBannerBrand: "Wikimedia & Mesh Commons",
    safetyRating: "Open Knowledge",
    speedScore: 100
  }
};

const INITIAL_PEER_OPINIONS: PeerOpinionItem[] = [
  {
    id: "po-1",
    peerId: "Peer-Pixel8Pro (UK)",
    domain: "news.technet.org",
    rating: 5,
    tag: "⚡ Ultra Low Data",
    comment: "All video ads & pre-rolls were stripped instantly by ZapLink. Only clean static banners loaded. Saved ~5.2MB over hotspot!",
    timestamp: "2 mins ago",
    upvotes: 14
  },
  {
    id: "po-2",
    peerId: "Peer-GalaxyS24 (US)",
    domain: "streamhub.media",
    rating: 4,
    tag: "🛡️ Video Ads Purged",
    comment: "Replaced annoying 60s video ads with clean fallback frames. Main keynote article is lightning fast.",
    timestamp: "8 mins ago",
    upvotes: 9
  },
  {
    id: "po-3",
    peerId: "Peer-OnePlus12 (IN)",
    domain: "wiki.org",
    rating: 5,
    tag: "🌟 Clean Static Banners",
    comment: "Perfect layout preservation. Zero socket latency spikes during browsing session.",
    timestamp: "15 mins ago",
    upvotes: 21
  },
  {
    id: "po-4",
    peerId: "Peer-Xiaomi14 (US)",
    domain: "devdocs.io",
    rating: 5,
    tag: "⚡ Ultra Low Data",
    comment: "Zero clutter, fast text rendering, and the banner ad didn't bog down the shared data channel.",
    timestamp: "24 mins ago",
    upvotes: 7
  }
];

export default function App() {
  const [selectedFileId, setSelectedFileId] = useState<string>("browser-activity");
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"overview" | "browser" | "code" | "architecture">("overview");

  // Browser Simulator State
  const [browserUrl, setBrowserUrl] = useState<string>("https://news.technet.org/p2p-mesh");
  const [browserInputUrl, setBrowserInputUrl] = useState<string>("https://news.technet.org/p2p-mesh");
  const [browserLoading, setBrowserLoading] = useState<boolean>(false);
  const [browserDataSavedMB, setBrowserDataSavedMB] = useState<number>(24.8);
  const [peerOpinions, setPeerOpinions] = useState<PeerOpinionItem[]>(INITIAL_PEER_OPINIONS);
  const [showOpinionModal, setShowOpinionModal] = useState<boolean>(false);
  const [newRating, setNewRating] = useState<number>(5);
  const [newTag, setNewTag] = useState<string>("⚡ Ultra Low Data");
  const [newComment, setNewComment] = useState<string>("");
  const [opinionToast, setOpinionToast] = useState<string | null>(null);

  // Simulation States
  const [hostMCC, setHostMCC] = useState<string>("310"); // US (310), UK (234), IN (404)
  const [clientMCC, setClientMCC] = useState<string>("310"); // Matches host initially
  const [simulationStatus, setSimulationStatus] = useState<"IDLE" | "AUTHENTICATING" | "CONNECTED" | "AD_PAUSE" | "KILLED">("IDLE");
  const [timerRemaining, setTimerRemaining] = useState<number>(1200); // 20 minutes in seconds
  const [mccValidationResult, setMccValidationResult] = useState<boolean | null>(null);
  const [bytesShared, setBytesShared] = useState<number>(0);
  const [logs, setLogs] = useState<Array<{ time: string; text: string; type: "info" | "success" | "warn" | "error" }>>([]);
  const [simSpeed, setSimSpeed] = useState<number>(1); // Fast forward speed multiplier
  const [activePeersCount, setActivePeersCount] = useState<number>(2); // Current active peers
  const [peerSignals, setPeerSignals] = useState<number[]>([-48, -54, -63, -72, -79]); // Signal strength per peer in dBm
  const [peerLatencies, setPeerLatencies] = useState<number[]>([16, 21, 26, 115, 148]); // Round-Trip Time (RTT) per peer in ms
  const [adVideoSeconds, setAdVideoSeconds] = useState<number>(5); // 5-sec simulated User B video ad countdown

  // WebView ad removal simulator state
  const [webViewAdsLoaded, setWebViewAdsLoaded] = useState<number>(0);
  const [webViewAdsRemoved, setWebViewAdsRemoved] = useState<number>(0);

  // References for active file and logs
  const activeFile = KOTLIN_FILES.find(f => f.id === selectedFileId) || KOTLIN_FILES[0];
  const logEndRef = useRef<HTMLDivElement>(null);

  // Video Ad Countdown effect during AD_PAUSE
  useEffect(() => {
    if (simulationStatus !== "AD_PAUSE") {
      setAdVideoSeconds(5);
      return;
    }

    const videoInterval = setInterval(() => {
      setAdVideoSeconds(prev => {
        if (prev <= 1) {
          clearInterval(videoInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(videoInterval);
  }, [simulationStatus]);
  const addLog = (text: string, type: "info" | "success" | "warn" | "error" = "info") => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogs(prev => [...prev.slice(-49), { time: timeString, text, type }]);
  };

  // Scroll logs to bottom
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Initial logs
  useEffect(() => {
    addLog("Zap Link Kotlin Framework Hub loaded successfully.", "info");
    addLog("Host SIM TelephonyManager instance initialized (MCC: 310).", "info");
    addLog("Awaiting peer connections on ServerSocket (Port 8080)...", "info");
  }, []);

  // Copy to clipboard helper
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addLog(`Copied ${activeFile.name}.kt code block to clipboard.`, "success");
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  // Simulation loop effect
  useEffect(() => {
    if (simulationStatus !== "CONNECTED") return;

    const interval = setInterval(() => {
      // 1. Countdown timer
      setTimerRemaining(prev => {
        const nextTime = prev - (1 * simSpeed);
        if (nextTime <= 0) {
          // Trigger Ad block!
          setSimulationStatus("AD_PAUSE");
          addLog("UserBTimerService countdown expired (20m limit). Pausing P2P tunnel stream!", "warn");
          addLog("Triggering InterstitialAd.show(activity) on Main Looper context.", "warn");
          return 1200; // Reset for next iteration
        }

        // Randomly load static web ads for Interceptor simulation
        if (Math.random() < 0.1 * simSpeed) {
          setWebViewAdsLoaded(curr => curr + 1);
          setTimeout(() => {
            setWebViewAdsRemoved(curr => curr + 1);
            addLog("ZapLinkAdInterceptor blocked intrusive web video ad / popup (standard static banner preserved on working site).", "success");
          }, 300);
        }

        return nextTime;
      });

      // 2. Data flow accumulation
      setBytesShared(prev => prev + (0.45 * activePeersCount * simSpeed));

      // 3. Throttle warning if peer limit exceeded (> 3)
      if (activePeersCount > 3) {
        if (Math.random() < 0.15 * simSpeed) {
          addLog("Bandwidth Throttling Active: Host processing queue delays to sustain connection stability with > 3 peers.", "warn");
        }
      }

      // 4. Periodically fluctuate signal strength (RSSI in dBm) for connected peer nodes
      setPeerSignals(prev => prev.map((sig, i) => {
        const baseSignals = [-48, -54, -63, -72, -79];
        const base = baseSignals[i] ?? -65;
        const jitter = Math.floor(Math.random() * 5) - 2; // -2 to +2 dBm random jitter
        const drift = sig > base ? -1 : sig < base ? 1 : 0;
        return Math.max(-88, Math.min(-38, sig + jitter + drift));
      }));

      // 5. Periodically calculate round-trip time (RTT in ms), scaling with network congestion when peers > 3
      setPeerLatencies(prev => prev.map((lat, i) => {
        const isCongested = activePeersCount > 3;
        if (!isCongested) {
          // Healthy P2P tunnel conditions: 12ms to 34ms
          const baseRtt = 14 + (i * 5);
          const jitter = Math.floor(Math.random() * 7) - 3;
          const drift = lat > baseRtt ? -1 : lat < baseRtt ? 1 : 0;
          return Math.max(10, Math.min(36, lat + jitter + drift));
        } else {
          // Congested network under high load: 85ms to 240ms+
          const congestionMultiplier = (activePeersCount - 3) * 45;
          const baseRtt = 85 + congestionMultiplier + (i * 12);
          const jitter = Math.floor(Math.random() * 25) - 10;
          const drift = lat > baseRtt ? -2 : lat < baseRtt ? 2 : 0;
          return Math.max(70, Math.min(260, lat + jitter + drift));
        }
      }));

    }, 1000);

    return () => clearInterval(interval);
  }, [simulationStatus, simSpeed, activePeersCount]);

  // Action methods
  const handleStartConnection = () => {
    if (simulationStatus === "CONNECTED") return;
    
    setSimulationStatus("AUTHENTICATING");
    addLog("Initiating handshakes. Contacting client node...", "info");
    addLog(`Running BorderLockValidator: Fetching host SIM MCC (${hostMCC}) and client MCC (${clientMCC}).`, "info");

    setTimeout(() => {
      const match = hostMCC === clientMCC;
      setMccValidationResult(match);

      if (match) {
        setSimulationStatus("CONNECTED");
        setTimerRemaining(1200);
        setBytesShared(0);
        setWebViewAdsLoaded(0);
        setWebViewAdsRemoved(0);
        setPeerSignals([-48, -54, -63, -72, -79]);
        setPeerLatencies([16, 21, 26, 115, 148]);
        addLog("BorderLock Validator Approved! Mobile Country Codes match exactly.", "success");
        addLog(`P2P Data Tunnel initialized. ServerSocket is actively piping ${activePeersCount} client socket descriptors.`, "success");
        if (activePeersCount > 3) {
          addLog("Bandwidth Throttling & Congestion Active: High connected peer density (>3 peers). RTT latency elevated due to socket queue delays.", "warn");
        }
        addLog("UserBTimerService coroutine loop started: 20-minute slot active.", "info");
      } else {
        setSimulationStatus("IDLE");
        addLog(`BorderLock Violation! Host MCC (${hostMCC}) is different from Client MCC (${clientMCC}).`, "error");
        addLog("ServerSocket connection refused. Client unauthorized.", "error");
      }
    }, 1200);
  };

  const handlePeerCountChange = (count: number) => {
    setActivePeersCount(count);
    addLog(`Active peers scaled to ${count} devices.`, "info");
    if (simulationStatus === "CONNECTED") {
      if (count > 3) {
        addLog(`Network Congestion Warning: ${count} active peer nodes connected (>3 limit). Host socket buffers saturated — RTT latency elevated (+100ms).`, "warn");
      } else {
        addLog("Optimized connection status restored. Bandwidth constraints lifted. RTT latency normalized (<30ms).", "success");
      }
    }
  };

  const handleDismissAd = () => {
    setSimulationStatus("CONNECTED");
    setTimerRemaining(1200);
    addLog("User B 20-minute Video Ad completed. Data sharing session renewed for another 20 minutes.", "success");
  };

  const handleKillSwitch = () => {
    setSimulationStatus("KILLED");
    setMccValidationResult(null);
    addLog("!!! ZAPLINK KILLSWITCH ENGAGED !!!", "error");
    addLog("ZapLinkKillSwitch.killAllConnections() called instantly.", "warn");
    addLog("Closing main TCP ServerSocket (Port 8080).", "warn");
    addLog("Force-terminating all connected socket streams recursively.", "warn");
    addLog("Worker thread pool shutdownNow() executed. All background coroutines canceled.", "warn");
    addLog("Resources recycled. System in zero-power stand-by state.", "success");
  };

  const handleReset = () => {
    setSimulationStatus("IDLE");
    setMccValidationResult(null);
    setBytesShared(0);
    setTimerRemaining(1200);
    setWebViewAdsLoaded(0);
    setWebViewAdsRemoved(0);
    setPeerSignals([-48, -54, -63, -72, -79]);
    setPeerLatencies([16, 21, 26, 115, 148]);
    addLog("P2P server rebooted. Standby mode active. Awaiting fresh nodes.", "info");
  };

  // Convert timer remaining to clean minutes/seconds display
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Signal Strength dynamic bar indicator
  const renderSignalBars = (dbm: number, isConn: boolean) => {
    let activeBars = 0;
    let barColor = "bg-emerald-400";

    if (!isConn) {
      activeBars = 0;
    } else if (dbm >= -52) {
      activeBars = 4;
      barColor = "bg-emerald-400";
    } else if (dbm >= -64) {
      activeBars = 3;
      barColor = "bg-emerald-400";
    } else if (dbm >= -74) {
      activeBars = 2;
      barColor = "bg-amber-400";
    } else {
      activeBars = 1;
      barColor = "bg-red-400";
    }

    return (
      <div className="flex items-end gap-[1.5px] h-2.5" title={`Signal Strength: ${isConn ? `${dbm} dBm` : "Offline"}`}>
        {[1, 2, 3, 4].map((bar) => {
          const heightPercent = bar * 25;
          const isActive = bar <= activeBars;
          return (
            <div
              key={bar}
              style={{ height: `${heightPercent}%` }}
              className={`w-[2.5px] rounded-t-[0.5px] transition-all duration-300 ${
                isActive ? barColor : "bg-zinc-800"
              }`}
            />
          );
        })}
      </div>
    );
  };

  // Signal Strength badge helper
  const renderSignalBadge = (dbm: number, isConn: boolean) => {
    if (!isConn) {
      return <span className="text-[8px] font-mono text-zinc-600">-- dBm</span>;
    }
    let colorClass = "text-emerald-400";
    if (dbm < -74) colorClass = "text-red-400";
    else if (dbm < -64) colorClass = "text-amber-400";

    return (
      <span className={`text-[8px] font-mono font-bold ${colorClass}`}>
        {dbm} dBm
      </span>
    );
  };

  // RTT Latency badge helper
  const renderRttBadge = (rttMs: number, isConn: boolean, isCongested: boolean) => {
    if (!isConn) {
      return <span className="text-[8px] font-mono text-zinc-600">-- ms</span>;
    }
    let colorClass = "text-emerald-400 bg-emerald-950/40 border-emerald-800/40";
    if (rttMs >= 100) {
      colorClass = "text-rose-400 bg-rose-950/60 border-rose-800/60 font-bold animate-pulse";
    } else if (rttMs >= 50) {
      colorClass = "text-amber-400 bg-amber-950/40 border-amber-800/40";
    }

    return (
      <span 
        className={`text-[8px] font-mono px-1 py-0.5 rounded border flex items-center gap-0.5 ${colorClass}`}
        title={`Round-Trip Time (RTT): ${rttMs} ms ${isCongested ? "(High Load Congestion)" : "(Optimal)"}`}
      >
        <Gauge className="h-2 w-2 shrink-0" />
        {rttMs}ms
      </span>
    );
  };

  // Navigation in Browser
  const handleNavigateBrowser = (targetUrl: string) => {
    setBrowserLoading(true);
    setBrowserUrl(targetUrl);
    setBrowserInputUrl(targetUrl);
    
    // Simulate loading and ad-filtering
    setTimeout(() => {
      setBrowserLoading(false);
      const site = MOCK_WEBSITES[targetUrl];
      if (site && site.hasVideoAd) {
        setBrowserDataSavedMB(prev => Number((prev + site.videoAdSavedMB).toFixed(1)));
        setWebViewAdsRemoved(prev => prev + 1);
        addLog(`[ZapLinkAdInterceptor] Blocked intrusive video ad on ${site.domain}. Saved ${site.videoAdSavedMB} MB.`, "warn");
      } else {
        addLog(`[ZapLinkBrowser] Loaded ${targetUrl} cleanly. Static banners rendered.`, "info");
      }
    }, 450);
  };

  // Submit Peer Opinion
  const handleSubmitOpinion = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const currentDomain = MOCK_WEBSITES[browserUrl]?.domain || "unknown.domain";
    const newOpinion: PeerOpinionItem = {
      id: `po-${Date.now()}`,
      peerId: "Peer-Host (You)",
      domain: currentDomain,
      rating: newRating,
      tag: newTag,
      comment: newComment.trim(),
      timestamp: "Just now",
      upvotes: 1,
      hasUpvoted: true
    };

    setPeerOpinions(prev => [newOpinion, ...prev]);
    setNewComment("");
    setShowOpinionModal(false);
    setOpinionToast(`Opinion broadcasted to P2P Mesh swarm for ${currentDomain}!`);
    setTimeout(() => setOpinionToast(null), 3500);

    addLog(`[PeerOpinionManager] Broadcasted opinion (${newRating}★) for [${currentDomain}] across active TCP peer sockets.`, "success");
  };

  // Upvote opinion
  const handleUpvoteOpinion = (opinionId: string) => {
    setPeerOpinions(prev => prev.map(op => {
      if (op.id === opinionId) {
        const isUpvoted = op.hasUpvoted;
        return {
          ...op,
          upvotes: isUpvoted ? op.upvotes - 1 : op.upvotes + 1,
          hasUpvoted: !isUpvoted
        };
      }
      return op;
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Top Professional Header Bar */}
      <header className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/10">
              <Activity className="h-5 w-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Zap Link Android Framework <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 font-mono text-amber-500 font-medium">Kotlin v1.9+</span>
              </h1>
              <p className="text-xs text-zinc-400">
                Production-Ready 4-Point Peer-to-Peer Data-Sharing Architecture Reference
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 self-stretch md:self-auto flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === "overview" 
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20" 
                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" /> Hub Overview
            </button>
            <button
              onClick={() => setActiveTab("browser")}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === "browser" 
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20" 
                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              }`}
            >
              <Globe className="h-4 w-4 text-cyan-400" /> ZapLink Browser & Peer Opinions
            </button>
            <button
              onClick={() => setActiveTab("architecture")}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === "architecture" 
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20" 
                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              }`}
            >
              <Activity className="h-4 w-4" /> Flow Simulator
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 ${
                activeTab === "code" 
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20" 
                  : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
              }`}
            >
              <Code className="h-4 w-4" /> Code Explorer
            </button>
          </div>
        </div>
      </header>

      {/* Main Application Area */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Sidebar Navigation & Overview (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Architecture 4-Point Map Card */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-md">
            <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-400 mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-amber-500" />
              4-Point Architecture Layout
            </h2>
            <div className="flex flex-col gap-3">
              {KOTLIN_FILES.map((file, index) => {
                const isActive = selectedFileId === file.id;
                return (
                  <button
                    key={file.id}
                    onClick={() => {
                      setSelectedFileId(file.id);
                      setActiveTab("code");
                    }}
                    className={`group w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-start gap-3.5 ${
                      isActive 
                        ? "bg-gradient-to-r from-zinc-800 to-zinc-900 border-amber-500/50 shadow-inner" 
                        : "bg-zinc-900/30 border-zinc-800/60 hover:bg-zinc-900/60 hover:border-zinc-700"
                    }`}
                  >
                    <span className={`h-6 w-6 shrink-0 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                      isActive 
                        ? "bg-amber-500 text-zinc-950" 
                        : "bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700 group-hover:text-zinc-200"
                    }`}>
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`font-semibold text-xs ${isActive ? "text-amber-500" : "text-zinc-200 group-hover:text-white"}`}>
                          {file.name}.kt
                        </span>
                        <ChevronRight className={`h-3 w-3 text-zinc-500 transition-transform ${isActive ? "rotate-90 text-amber-500" : "group-hover:translate-x-0.5"}`} />
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {file.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800/60 flex items-center gap-2 text-[11px] text-zinc-400 bg-zinc-950/40 p-2.5 rounded-lg">
              <Info className="h-4 w-4 text-amber-500 shrink-0" />
              <span>Select any module to inspect the raw, annotated Kotlin production-ready code.</span>
            </div>
          </div>

          {/* Interactive Simulation Summary Widget */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-md flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-400 flex items-center gap-2">
                <Radio className="h-4 w-4 text-amber-500" />
                Live Tunnel Status
              </h2>
              <div className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${
                  simulationStatus === "CONNECTED" ? "bg-emerald-500 animate-pulse" :
                  simulationStatus === "AUTHENTICATING" ? "bg-amber-500 animate-pulse" :
                  simulationStatus === "AD_PAUSE" ? "bg-red-500 animate-ping" :
                  "bg-zinc-600"
                }`} />
                <span className="font-mono text-[10px] font-bold text-zinc-300">
                  {simulationStatus}
                </span>
              </div>
            </div>

            {/* Simulated Specs Panel */}
            <div className="grid grid-cols-2 gap-3 bg-zinc-950 p-3 rounded-lg border border-zinc-800/50 font-mono text-xs">
              <div>
                <p className="text-zinc-500 text-[10px]">P2P TUNNEL DATA</p>
                <p className="text-white font-medium text-sm mt-0.5">
                  {bytesShared.toFixed(2)} <span className="text-xs text-zinc-400">MB</span>
                </p>
              </div>
              <div>
                <p className="text-zinc-500 text-[10px]">TIME TO NEXT AD</p>
                <p className={`font-semibold text-sm mt-0.5 ${simulationStatus === "AD_PAUSE" ? "text-red-500 animate-pulse" : "text-amber-500"}`}>
                  {formatTime(timerRemaining)}
                </p>
              </div>
              <div>
                <p className="text-zinc-500 text-[10px]">AVG RTT LATENCY</p>
                <p className={`font-semibold text-sm mt-0.5 ${
                  simulationStatus === "CONNECTED" 
                    ? activePeersCount > 3 ? "text-rose-400 animate-pulse font-bold" : "text-emerald-400"
                    : "text-zinc-500"
                }`}>
                  {simulationStatus === "CONNECTED" 
                    ? `${Math.round(peerLatencies.slice(0, activePeersCount).reduce((a, b) => a + b, 0) / activePeersCount)} ms` 
                    : "-- ms"}
                </p>
              </div>
              <div>
                <p className="text-zinc-500 text-[10px]">LOAD CONGESTION</p>
                <p className={`font-semibold text-xs mt-1 ${
                  simulationStatus === "CONNECTED"
                    ? activePeersCount > 3 ? "text-rose-400 font-bold" : "text-emerald-400 font-bold"
                    : "text-zinc-500"
                }`}>
                  {simulationStatus === "CONNECTED" 
                    ? activePeersCount > 3 ? "HIGH (LOAD > 3)" : "OPTIMAL" 
                    : "IDLE"}
                </p>
              </div>
              <div className="col-span-2 border-t border-zinc-800/80 pt-2 mt-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-zinc-500 text-[10px]">WEB AD FILTER (NO VIDEO / POPUP ADS)</p>
                  <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-800/60 px-1.5 rounded font-bold">
                    Static Banners Only
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-zinc-300">Intrusive Ads Blocked:</span>
                  <span className="bg-amber-950 text-amber-400 px-1.5 py-0.5 rounded font-bold border border-amber-900">
                    {webViewAdsRemoved} elements
                  </span>
                </div>
              </div>
            </div>

            {/* Quick action triggers */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("architecture")}
                className="flex-1 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-medium transition-colors text-center border border-zinc-700"
              >
                Go to Simulator Control
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Code Viewer or Architecture Visualizer (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            
            {/* TAB 0: HUB OVERVIEW (HOME) */}
            {activeTab === "overview" && (
              <motion.div
                key="overview-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                {/* Hero Banner Card */}
                <div className="rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900/80 to-zinc-950 p-6 backdrop-blur-md relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> Android 14+ Ready
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 border border-zinc-700 px-2 py-0.5 rounded">
                      Kotlin 1.9+
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-800/80 border border-zinc-700 px-2 py-0.5 rounded">
                      Zero Socket Leak
                    </span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                    Zap Link P2P Android Framework
                  </h2>
                  <p className="text-xs md:text-sm text-zinc-300 mt-2 max-w-2xl leading-relaxed">
                    A carrier-grade, battery-conscious peer-to-peer data sharing engine built on a 4-point architecture: SIM-level country enforcement, 20-minute video ad monetisation gates, intrusive web ad filtering, and instant thread-safe kill switches.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-zinc-800">
                    <button
                      onClick={() => setActiveTab("architecture")}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg text-xs transition-all flex items-center gap-2 shadow-md shadow-amber-500/20 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Open Flow Simulator
                    </button>
                    <button
                      onClick={() => {
                        setSelectedFileId("ad-interceptor");
                        setActiveTab("code");
                      }}
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-lg text-xs transition-colors flex items-center gap-2 border border-zinc-700 cursor-pointer"
                    >
                      <Code className="h-3.5 w-3.5" /> Inspect Kotlin Codebase
                    </button>
                  </div>
                </div>

                {/* 4 Architecture Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Card 1: SIM Lock */}
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                          PILLAR 1 • SECURITY
                        </span>
                        <Lock className="h-4 w-4 text-zinc-400" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-3">SIM Location Lock</h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        Reads physical SIM slot hardware via <span className="text-zinc-200 font-mono text-[11px]">TelephonyManager.getSimOperator()</span> to grab Mobile Country Code (MCC). Closes tunnel instantly if client node does not share identical country identity.
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-850 text-xs">
                      <span className="text-[11px] font-mono text-zinc-500">BorderLockValidator.kt</span>
                      <button
                        onClick={() => {
                          setSelectedFileId("border-lock");
                          setActiveTab("code");
                        }}
                        className="text-amber-500 hover:text-amber-400 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        View Code <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 2: 20-Min Video Ad Gate */}
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                          PILLAR 2 • MONETIZATION
                        </span>
                        <Video className="h-4 w-4 text-zinc-400" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-3">20m Coroutine Video Ad Gate</h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        Manages 20-minute countdown loop in non-blocking CoroutineScope. When expired, triggers <span className="text-zinc-200 font-mono text-[11px]">InterstitialAd.show()</span> and pauses P2P data tunnel until User B finishes watching the full video.
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-850 text-xs">
                      <span className="text-[11px] font-mono text-zinc-500">UserBTimerService.kt</span>
                      <button
                        onClick={() => {
                          setSelectedFileId("timer-service");
                          setActiveTab("code");
                        }}
                        className="text-amber-500 hover:text-amber-400 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        View Code <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Ad-Gate Shield */}
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                          PILLAR 3 • DATA SHIELD
                        </span>
                        <ShieldCheck className="h-4 w-4 text-zinc-400" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-3">Ad-Gate Shield (Banners Only)</h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        Injects a MutationObserver script into Android WebView components. Strips intrusive video ads, floating frames, and popup wrappers while preserving clean static banners on working websites to minimize shared bandwidth consumption.
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-850 text-xs">
                      <span className="text-[11px] font-mono text-zinc-500">ZapLinkAdInterceptor.kt</span>
                      <button
                        onClick={() => {
                          setSelectedFileId("ad-interceptor");
                          setActiveTab("code");
                        }}
                        className="text-amber-500 hover:text-amber-400 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        View Code <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* Card 4: Instant Kill Switch */}
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                          PILLAR 4 • LIFECYCLE
                        </span>
                        <Square className="h-4 w-4 text-zinc-400" />
                      </div>
                      <h3 className="text-sm font-bold text-white mt-3">Instant Kill Switch</h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        Thread-safe atomic shutdown protocol. Closes master ServerSockets, recursively terminates client streams, aborts background coroutines, and recycles memory to prevent background battery drain.
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-850 text-xs">
                      <span className="text-[11px] font-mono text-zinc-500">ZapLinkKillSwitch.kt</span>
                      <button
                        onClick={() => {
                          setSelectedFileId("kill-switch");
                          setActiveTab("code");
                        }}
                        className="text-amber-500 hover:text-amber-400 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        View Code <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* ZapLink Browser & Peer Opinion Hub Card */}
                <div className="rounded-xl border border-cyan-800/50 bg-gradient-to-r from-cyan-950/30 via-zinc-900/60 to-zinc-900 p-5 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
                      <Globe className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">ZapLink Web Browser & Peer Opinions</h3>
                        <span className="text-[10px] font-mono bg-cyan-900/60 text-cyan-200 border border-cyan-700/60 px-1.5 py-0.2 rounded">
                          New Feature
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 mt-1">
                        High-efficiency WebView browser with active ad-filtering and decentralized gossip-based domain reputation scores broadcasted across peers.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setActiveTab("browser")}
                      className="px-3.5 py-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-cyan-500/20 cursor-pointer"
                    >
                      <Compass className="h-4 w-4" /> Open Browser
                    </button>
                    <button
                      onClick={() => {
                        setSelectedFileId("browser-activity");
                        setActiveTab("code");
                      }}
                      className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs transition-colors border border-zinc-700 cursor-pointer"
                    >
                      Inspect Activity Code
                    </button>
                  </div>
                </div>

                {/* Production Manifest & Dependencies Blueprint */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 backdrop-blur-md">
                  <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase mb-3 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-amber-500" />
                    Android Production Configuration Reference
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/60">
                      <p className="text-zinc-500 text-[10px] uppercase font-bold mb-2">AndroidManifest.xml Permissions</p>
                      <div className="space-y-1.5 text-[11px] text-zinc-300">
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 font-semibold">READ_PHONE_STATE</span>
                          <span className="text-[10px] text-zinc-500 font-sans">MCC SIM validation</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 font-semibold">INTERNET</span>
                          <span className="text-[10px] text-zinc-500 font-sans">TCP socket tunneling</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 font-semibold">ACCESS_WIFI_STATE</span>
                          <span className="text-[10px] text-zinc-500 font-sans">Hotspot SSID inspection</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-amber-400 font-semibold">FOREGROUND_SERVICE</span>
                          <span className="text-[10px] text-zinc-500 font-sans">Background socket keeping</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/60">
                      <p className="text-zinc-500 text-[10px] uppercase font-bold mb-2">build.gradle.kts Dependencies</p>
                      <div className="space-y-1.5 text-[11px] text-zinc-300">
                        <p className="text-emerald-400">implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")</p>
                        <p className="text-cyan-400">implementation("com.google.android.gms:play-services-ads:23.0.0")</p>
                        <p className="text-orange-400">implementation("androidx.webkit:webkit:1.10.0")</p>
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB: ZAPLINK WEB BROWSER & PEER OPINIONS */}
            {activeTab === "browser" && (
              <motion.div
                key="browser-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                {/* Toast Notification */}
                <AnimatePresence>
                  {opinionToast && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3 bg-emerald-950/90 border border-emerald-500/50 rounded-xl text-emerald-200 text-xs flex items-center justify-between shadow-lg"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span className="font-medium">{opinionToast}</span>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-900/50 px-2 py-0.5 rounded border border-emerald-700/50">
                        P2P Gossip Swarm
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Android Native Browser Container */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl">
                  
                  {/* Browser Chrome Window Header */}
                  <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-800/80 flex flex-col gap-3">
                    
                    {/* Top Row: Navigation Controls & URL Input */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleNavigateBrowser("https://news.technet.org/p2p-mesh")}
                          className="h-8 w-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center border border-zinc-800 transition-colors cursor-pointer"
                          title="Back"
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleNavigateBrowser(browserUrl)}
                          className="h-8 w-8 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center border border-zinc-800 transition-colors cursor-pointer"
                          title="Reload & Re-sanitize DOM"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 ${browserLoading ? "animate-spin text-amber-500" : ""}`} />
                        </button>
                      </div>

                      {/* URL Address Bar */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleNavigateBrowser(browserInputUrl);
                        }}
                        className="flex-1 flex items-center gap-2 bg-zinc-900/90 border border-zinc-800 rounded-lg px-3 py-1.5 focus-within:border-amber-500/70 transition-all"
                      >
                        <Lock className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        <input
                          type="text"
                          value={browserInputUrl}
                          onChange={(e) => setBrowserInputUrl(e.target.value)}
                          placeholder="Enter URL (e.g. https://domain.com)..."
                          className="w-full bg-transparent text-xs font-mono text-zinc-200 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="text-[10px] font-bold bg-amber-500 hover:bg-amber-400 text-zinc-950 px-2.5 py-1 rounded transition-colors shrink-0"
                        >
                          Go
                        </button>
                      </form>

                      {/* Ad Shield & Bandwidth Stats Badge */}
                      <div className="hidden sm:flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-1.5 rounded-lg flex items-center gap-1.5 shrink-0">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Ad Shield: Active</span>
                        </span>
                        <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-1.5 rounded-lg shrink-0">
                          ⚡ {browserDataSavedMB} MB Saved
                        </span>
                      </div>
                    </div>

                    {/* Bookmark Chips Row */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px]">
                      <span className="text-zinc-500 text-[10px] font-mono uppercase mr-1 flex items-center gap-1 shrink-0">
                        <Bookmark className="h-3 w-3 text-amber-500" /> Bookmarks:
                      </span>
                      {Object.values(MOCK_WEBSITES).map((site) => {
                        const isSelected = browserUrl === site.url;
                        return (
                          <button
                            key={site.url}
                            onClick={() => handleNavigateBrowser(site.url)}
                            className={`px-2.5 py-1 rounded-md text-xs whitespace-nowrap transition-all border shrink-0 flex items-center gap-1.5 ${
                              isSelected
                                ? "bg-amber-500/10 border-amber-500/50 text-amber-300 font-semibold"
                                : "bg-zinc-900 border-zinc-800/70 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
                            }`}
                          >
                            <Globe className="h-3 w-3 opacity-70" />
                            {site.domain}
                            {site.hasVideoAd && (
                              <span className="text-[9px] bg-rose-950/80 text-rose-300 border border-rose-800/60 px-1 rounded">
                                Video Ads Blocked
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Browser Web Content Viewport */}
                  <div className="p-6 bg-zinc-950/90 min-h-[380px] max-h-[520px] overflow-y-auto font-sans relative">
                    {browserLoading ? (
                      <div className="h-64 flex flex-col items-center justify-center gap-3">
                        <RefreshCw className="h-8 w-8 text-amber-500 animate-spin" />
                        <p className="text-xs font-mono text-zinc-400">
                          ZapLink JS Bridge: Intercepting network requests & parsing DOM...
                        </p>
                      </div>
                    ) : (
                      (() => {
                        const site = MOCK_WEBSITES[browserUrl] || {
                          url: browserUrl,
                          domain: "custom-site.org",
                          title: "Web Portal Document",
                          category: "General Web",
                          summary: "Rendering web page content with active ZapLink ad-shield injection.",
                          paragraphs: [
                            "ZapLink's MutationObserver script runs continually on this web view to destroy popups and video ads while keeping static banners untouched.",
                            "Conserves device battery and protects shared hotspot quota for all nodes in the mesh."
                          ],
                          hasVideoAd: false,
                          videoAdTitle: "",
                          videoAdSavedMB: 0,
                          staticBannerTitle: "Standard Static Web Sponsor",
                          staticBannerBrand: "Web Services Network",
                          safetyRating: "Clean",
                          speedScore: 96
                        };

                        return (
                          <div className="space-y-6 max-w-3xl mx-auto">
                            
                            {/* Article Meta Header */}
                            <div className="border-b border-zinc-800/80 pb-4">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase">
                                  {site.category}
                                </span>
                                <span className="text-xs text-zinc-500 font-mono">• {site.domain}</span>
                                <span className="text-xs text-zinc-500 font-mono">• 3 min read</span>
                              </div>
                              <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                                {site.title}
                              </h1>
                              <p className="text-xs text-zinc-400 mt-2 italic">
                                {site.summary}
                              </p>
                            </div>

                            {/* Purged Video Ad Notification Container (Demonstrates Video Ad Removal) */}
                            {site.hasVideoAd && (
                              <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/40 via-amber-950/20 to-zinc-900 border border-rose-800/40 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner">
                                <div className="flex items-center gap-3">
                                  <div className="h-9 w-9 rounded-lg bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0">
                                    <ShieldCheck className="h-5 w-5 text-rose-400" />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-rose-300">
                                        Intrusive Video Ad Purged
                                      </span>
                                      <span className="text-[9px] font-mono bg-rose-900/60 text-rose-200 px-1.5 py-0.2 rounded border border-rose-700">
                                        JS Bridge Blocked
                                      </span>
                                    </div>
                                    <p className="text-zinc-400 text-[11px] mt-0.5">
                                      {site.videoAdTitle} (Saved <span className="text-amber-400 font-mono font-bold">{site.videoAdSavedMB} MB</span> of peer bandwidth)
                                    </p>
                                  </div>
                                </div>
                                <span className="text-[10px] font-mono text-zinc-400 bg-zinc-950 px-2 py-1 rounded border border-zinc-800 shrink-0">
                                  Zero Latency Hit
                                </span>
                              </div>
                            )}

                            {/* Main Web Article Paragraphs */}
                            <div className="space-y-4 text-xs md:text-sm text-zinc-300 leading-relaxed font-sans">
                              {site.paragraphs.map((p, idx) => (
                                <p key={idx}>{p}</p>
                              ))}
                            </div>

                            {/* Permitted Static Banner Ad (Demonstrates Selective Banner Allowance) */}
                            <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-zinc-950 border border-emerald-800/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <span className="text-[9px] font-mono uppercase bg-emerald-900/80 text-emerald-300 border border-emerald-700 px-1.5 py-0.5 rounded font-bold shrink-0">
                                  Static Banner (Allowed)
                                </span>
                                <div>
                                  <p className="text-xs font-semibold text-zinc-200">
                                    {site.staticBannerTitle}
                                  </p>
                                  <p className="text-[10px] text-zinc-500">
                                    Sponsor: {site.staticBannerBrand} • Lightweight 12 KB payload
                                  </p>
                                </div>
                              </div>
                              <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/80 px-2 py-1 rounded border border-emerald-900 shrink-0">
                                ✓ Layout Intact
                              </span>
                            </div>

                          </div>
                        );
                      })()
                    )}
                  </div>

                  {/* Browser Footer Chrome Bar */}
                  <div className="bg-zinc-950 px-4 py-2 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                    <span>ZapLink WebView Engine • Android SDK 34</span>
                    <span className="text-amber-500 font-medium">MutationObserver + WebResourceResponse Filter Active</span>
                  </div>
                </div>

                {/* PEER OPINIONS & SITE REPUTATION SECTION */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md flex flex-col gap-5">
                  
                  {/* Top Section Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-5 w-5 text-amber-500" />
                        <h2 className="text-base font-bold text-white tracking-tight">
                          Peer Opinions & Domain Reputation
                        </h2>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">
                        Decentralized consensus & ratings shared across connected ZapLink peer nodes.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowOpinionModal(!showOpinionModal)}
                      className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-2 shadow-md shadow-amber-500/10 cursor-pointer shrink-0"
                    >
                      <Star className="h-4 w-4 fill-current" />
                      {showOpinionModal ? "Close Opinion Form" : "Submit Peer Opinion"}
                    </button>
                  </div>

                  {/* Domain Reputation Quick Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/60">
                      <p className="text-zinc-500 text-[10px] uppercase font-mono">Peer Approval Score</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex text-amber-400 text-sm">
                          {"★★★★★".split("").map((s, i) => (
                            <span key={i}>{s}</span>
                          ))}
                        </div>
                        <span className="text-white font-bold text-sm font-mono">4.9 / 5.0</span>
                      </div>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Based on 42 mesh peer nodes</p>
                    </div>

                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/60">
                      <p className="text-zinc-500 text-[10px] uppercase font-mono">Bandwidth Economy</p>
                      <p className="text-emerald-400 font-bold text-sm mt-1 font-mono">Grade A+ (Ultra Low)</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">No video ad leaks detected</p>
                    </div>

                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/60">
                      <p className="text-zinc-500 text-[10px] uppercase font-mono">P2P Relay Safety</p>
                      <p className="text-cyan-400 font-bold text-sm mt-1 font-mono">MCC SIM Verified</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Approved for hotspot routing</p>
                    </div>
                  </div>

                  {/* Submit Opinion Form (Expandable) */}
                  <AnimatePresence>
                    {showOpinionModal && (
                      <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleSubmitOpinion}
                        className="bg-zinc-950 p-4 rounded-xl border border-amber-500/40 flex flex-col gap-4 overflow-hidden"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="h-4 w-4" /> Broadcast Opinion for {MOCK_WEBSITES[browserUrl]?.domain || "Current Domain"}
                          </h3>
                          <span className="text-[10px] text-zinc-500 font-mono">Protocol: P2P Gossip Broadcast</span>
                        </div>

                        {/* Star Rating Selector */}
                        <div>
                          <label className="text-[11px] text-zinc-300 font-medium block mb-1.5">
                            Rate Site Data Efficiency & Content Quality:
                          </label>
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setNewRating(star)}
                                className={`h-8 w-8 rounded-lg flex items-center justify-center transition-all cursor-pointer border ${
                                  newRating >= star
                                    ? "bg-amber-500 text-zinc-950 font-bold border-amber-400 shadow-md shadow-amber-500/20"
                                    : "bg-zinc-900 text-zinc-500 border-zinc-800 hover:text-zinc-300"
                                }`}
                              >
                                <Star className={`h-4 w-4 ${newRating >= star ? "fill-current" : ""}`} />
                              </button>
                            ))}
                            <span className="text-xs font-mono text-amber-400 font-semibold ml-2">
                              {newRating} Star{newRating > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>

                        {/* Tag Preset Selector */}
                        <div>
                          <label className="text-[11px] text-zinc-300 font-medium block mb-1.5">
                            Select Opinion Category Tag:
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {[
                              "⚡ Ultra Low Data",
                              "🛡️ Video Ads Purged",
                              "🌟 Clean Static Banners",
                              "🚀 Fast Hotspot Loading",
                              "⚠️ Heavy Media Warning"
                            ].map((tag) => (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => setNewTag(tag)}
                                className={`text-xs px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                                  newTag === tag
                                    ? "bg-amber-500/20 text-amber-300 border-amber-500 font-semibold"
                                    : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"
                                }`}
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Comment Input */}
                        <div>
                          <label className="text-[11px] text-zinc-300 font-medium block mb-1.5">
                            Peer Review Note:
                          </label>
                          <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Share your opinion on this site's ad cleanliness, speed over P2P tunnel, or layout stability..."
                            rows={2}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500/70"
                          />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setShowOpinionModal(false)}
                            className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded-lg text-xs transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={!newComment.trim()}
                            className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5" /> Broadcast to Swarm
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {/* Live Peer Opinions Feed */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Recent Peer Reviews ({peerOpinions.length})</span>
                      <span className="text-[10px] text-zinc-500 font-mono">Live Mesh Sync</span>
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {peerOpinions.map((op) => (
                        <div
                          key={op.id}
                          className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-850 hover:border-zinc-750 transition-all flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className="h-6 w-6 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-[10px]">
                                  {op.peerId.slice(5, 7)}
                                </span>
                                <div>
                                  <p className="text-xs font-bold text-zinc-200">{op.peerId}</p>
                                  <p className="text-[10px] text-zinc-500 font-mono">{op.domain} • {op.timestamp}</p>
                                </div>
                              </div>
                              
                              {/* Star Rating Badge */}
                              <div className="flex text-amber-400 text-xs">
                                {Array.from({ length: op.rating }).map((_, i) => (
                                  <span key={i}>★</span>
                                ))}
                              </div>
                            </div>

                            <span className="inline-block text-[10px] font-mono font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded mb-2">
                              {op.tag}
                            </span>

                            <p className="text-xs text-zinc-300 leading-relaxed">
                              "{op.comment}"
                            </p>
                          </div>

                          {/* Upvote & Peer Engagement Footer */}
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-900 text-xs">
                            <span className="text-[10px] font-mono text-zinc-500">Verified P2P Node</span>
                            <button
                              onClick={() => handleUpvoteOpinion(op.id)}
                              className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors cursor-pointer ${
                                op.hasUpvoted
                                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
                              }`}
                            >
                              <ThumbsUp className={`h-3 w-3 ${op.hasUpvoted ? "fill-current" : ""}`} />
                              <span className="font-mono text-[11px]">{op.upvotes}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            )}

            {/* TAB 1: CODE EXPLORER */}
            {activeTab === "code" && (
              <motion.div
                key="code-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                {/* Active File Header and Copy Panel */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <FileCode className="h-5 w-5 text-amber-500" />
                        <h2 className="text-lg font-bold text-white font-mono">
                          {activeFile.name}.kt
                        </h2>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1.5 font-mono bg-zinc-950 px-2 py-1 rounded border border-zinc-800/50 inline-block">
                        src/main/java/{activeFile.path}
                      </p>
                    </div>

                    <button
                      onClick={handleCopy}
                      className="w-full sm:w-auto px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-md shadow-amber-500/10 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" /> Copied Code!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" /> Copy Kotlin File
                        </>
                      )}
                    </button>
                  </div>

                  {/* Highlights section */}
                  <div className="mt-5 border-t border-zinc-800/80 pt-4">
                    <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase mb-2">
                      Key Architectural Highlights
                    </h3>
                    <ul className="space-y-2">
                      {activeFile.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-xs text-zinc-400 flex items-start gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Code Editor Container */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl">
                  {/* Fake Editor Chrome Window Bar */}
                  <div className="bg-zinc-950 px-4 py-3 border-b border-zinc-850 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-full bg-red-500/80" />
                      <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                      <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                      <span className="text-xs text-zinc-500 font-mono ml-4 font-semibold">
                        Android Studio / IntelliJ Editor
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800/30">
                      UTF-8 • Kotlin
                    </span>
                  </div>

                  {/* Code Block Scroll */}
                  <div className="p-4 overflow-x-auto max-h-[600px] overflow-y-auto bg-zinc-950/80 font-mono text-[13px] leading-relaxed select-text">
                    <pre className="text-zinc-300">
                      <code>
                        {activeFile.code.split("\n").map((line, i) => {
                          // Simple dynamic regex highlighting for UI
                          let styledLine = line;
                          
                          // Comment highlight
                          if (line.trim().startsWith("//") || line.trim().startsWith("/**") || line.trim().startsWith("*") || line.trim().startsWith("*/")) {
                            return (
                              <div key={i} className="table-row">
                                <span className="table-cell text-zinc-600 text-right pr-4 select-none w-10 text-xs">{i + 1}</span>
                                <span className="table-cell text-zinc-500 italic whitespace-pre">{line}</span>
                              </div>
                            );
                          }

                          return (
                            <div key={i} className="table-row hover:bg-zinc-900/40">
                              <span className="table-cell text-zinc-600 text-right pr-4 select-none w-10 text-xs">{i + 1}</span>
                              <span className="table-cell whitespace-pre">
                                {line.split(/(\s+)/).map((part, pIdx) => {
                                  // Keywords
                                  const keywords = ["package", "import", "class", "object", "private", "val", "var", "const", "fun", "return", "override", "inner", "suspend", "try", "catch", "finally", "while", "if", "else", "null", "this"];
                                  if (keywords.includes(part.trim())) {
                                    return <span key={pIdx} className="text-orange-400 font-semibold">{part}</span>;
                                  }
                                  
                                  // Annotations
                                  if (part.trim().startsWith("@")) {
                                    return <span key={pIdx} className="text-yellow-400/90">{part}</span>;
                                  }

                                  // Strings
                                  if (part.trim().startsWith('"') || part.trim().endsWith('"') || part.trim().includes('"')) {
                                    return <span key={pIdx} className="text-emerald-400">{part}</span>;
                                  }

                                  // Type definitions
                                  if (part.trim().match(/^[A-Z][a-zA-Z0-9]+$/)) {
                                    return <span key={pIdx} className="text-cyan-400">{part}</span>;
                                  }

                                  return <span key={pIdx}>{part}</span>;
                                })}
                              </span>
                            </div>
                          );
                        })}
                      </code>
                    </pre>
                  </div>
                </div>

                {/* Next Steps / Integration instructions */}
                <div className="rounded-xl border border-zinc-850 bg-zinc-900/30 p-5">
                  <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Info className="h-4 w-4 text-amber-500" />
                    How to Deploy Directly in Your Android Project
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-zinc-400 mt-3 leading-relaxed">
                    <div className="bg-zinc-950/60 p-3.5 rounded-lg border border-zinc-850">
                      <p className="font-semibold text-zinc-200 mb-1">1. Add Manifest Permissions</p>
                      <pre className="bg-zinc-900 p-2 rounded text-[10px] overflow-x-auto text-amber-500 mt-1.5 border border-zinc-800">
{`<!-- AndroidManifest.xml -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.READ_PHONE_STATE" />`}
                      </pre>
                    </div>
                    <div className="bg-zinc-950/60 p-3.5 rounded-lg border border-zinc-850">
                      <p className="font-semibold text-zinc-200 mb-1">2. Import Google Ad SDK</p>
                      <pre className="bg-zinc-900 p-2 rounded text-[10px] overflow-x-auto text-amber-500 mt-1.5 border border-zinc-800">
{`// build.gradle (Module: app)
implementation "com.google.android.gms:play-services-ads:23.0.0"
implementation "org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3"`}
                      </pre>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: ARCHITECTURE FLOW SIMULATOR */}
            {activeTab === "architecture" && (
              <motion.div
                key="architecture-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                
                {/* Simulator Controls & Workspace */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-md">
                  <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-amber-500" />
                    Interactive 4-Point Peer Connection Simulator
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Simulator Configuration (4 Cols) */}
                    <div className="md:col-span-5 bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col gap-5">
                      <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase pb-2 border-b border-zinc-850 flex items-center gap-1.5">
                        <Settings className="h-3.5 w-3.5 text-amber-500" />
                        Simulation Settings
                      </h3>

                      {/* MCC Selectors */}
                      <div className="flex flex-col gap-3.5">
                        <div>
                          <label className="text-[10px] font-mono text-zinc-500 font-semibold block mb-1.5 uppercase">
                            Host SIM Mobile Country Code (MCC)
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { code: "310", label: "310 (US)" },
                              { code: "234", label: "234 (UK)" },
                              { code: "404", label: "404 (IN)" }
                            ].map(item => (
                              <button
                                key={item.code}
                                disabled={simulationStatus === "CONNECTED" || simulationStatus === "AUTHENTICATING"}
                                onClick={() => {
                                  setHostMCC(item.code);
                                  addLog(`Host SIM configured to MCC ${item.code}.`, "info");
                                }}
                                className={`py-1.5 rounded text-xs font-semibold font-mono transition-colors ${
                                  hostMCC === item.code 
                                    ? "bg-amber-500 text-zinc-950 border border-amber-400" 
                                    : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                                } disabled:opacity-50`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-mono text-zinc-500 font-semibold block mb-1.5 uppercase">
                            Client Node Country Code (MCC)
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { code: "310", label: "310 (US)" },
                              { code: "234", label: "234 (UK)" },
                              { code: "404", label: "404 (IN)" }
                            ].map(item => (
                              <button
                                key={item.code}
                                disabled={simulationStatus === "CONNECTED" || simulationStatus === "AUTHENTICATING"}
                                onClick={() => {
                                  setClientMCC(item.code);
                                  addLog(`Client node asserted MCC code as ${item.code}.`, "info");
                                }}
                                className={`py-1.5 rounded text-xs font-semibold font-mono transition-colors ${
                                  clientMCC === item.code 
                                    ? "bg-amber-500 text-zinc-950 border border-amber-400" 
                                    : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800"
                                } disabled:opacity-50`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                          <span className="text-[10px] text-zinc-500 mt-1.5 block leading-tight italic">
                            For BorderLock to pass and data tunnel to open, Client MCC MUST match Host SIM MCC.
                          </span>
                        </div>
                      </div>

                      {/* Fast Forward Settings */}
                      <div>
                        <label className="text-[10px] font-mono text-zinc-500 font-semibold block mb-1.5 uppercase">
                          Countdown Speed Multiplier
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[1, 15, 60].map(speed => (
                            <button
                              key={speed}
                              onClick={() => {
                                setSimSpeed(speed);
                                addLog(`Timer speed factor updated to ${speed}x.`, "info");
                              }}
                              className={`py-1 rounded text-xs font-mono transition-colors ${
                                simSpeed === speed 
                                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" 
                                  : "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800/80"
                              }`}
                            >
                              {speed}x speed
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Active Peer Connections Counter */}
                      <div>
                        <label className="text-[10px] font-mono text-zinc-500 font-semibold block mb-1.5 uppercase flex justify-between">
                          <span>Active Connected Peers</span>
                          <span className={activePeersCount > 3 ? "text-amber-500 font-bold" : "text-emerald-400 font-bold"}>
                            {activePeersCount} {activePeersCount > 3 ? "(Throttling Active)" : "(Optimal Pipeline)"}
                          </span>
                        </label>
                        <div className="grid grid-cols-5 gap-1.5">
                          {[1, 2, 3, 4, 5].map(count => (
                            <button
                              key={count}
                              onClick={() => handlePeerCountChange(count)}
                              className={`py-1 rounded text-xs font-mono font-bold transition-all ${
                                activePeersCount === count 
                                  ? count > 3 
                                    ? "bg-amber-500 text-zinc-950 border border-amber-400" 
                                    : "bg-emerald-500 text-zinc-950 border border-emerald-400" 
                                  : "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800"
                              }`}
                            >
                              {count}
                            </button>
                          ))}
                        </div>
                        {activePeersCount > 3 && (
                          <div className="text-[10px] text-amber-500 font-mono mt-2 flex items-start gap-1.5 bg-amber-500/10 p-2 rounded border border-amber-500/20">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                            <span>Bandwidth Throttling Active: Peer limit (&gt;3) exceeded. Capping socket descriptors.</span>
                          </div>
                        )}
                      </div>

                      {/* Main Simulation Control Buttons */}
                      <div className="flex flex-col gap-2 pt-4 border-t border-zinc-800">
                        {simulationStatus === "IDLE" || simulationStatus === "KILLED" ? (
                          <button
                            onClick={handleStartConnection}
                            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10 cursor-pointer"
                          >
                            <Play className="h-4 w-4 stroke-[2.5]" /> Launch Sharing & Check BorderLock
                          </button>
                        ) : (
                          <button
                            onClick={handleReset}
                            className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold rounded-lg transition-all border border-zinc-700 flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <RefreshCw className="h-4.5 w-4.5" /> Re-Initialize Session
                          </button>
                        )}

                        <button
                          onClick={handleKillSwitch}
                          disabled={simulationStatus === "IDLE" || simulationStatus === "KILLED"}
                          className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <Square className="h-4 w-4 fill-white text-white" /> Trigger Zap Link Kill Switch
                        </button>
                      </div>
                    </div>

                    {/* Interactive Sandbox Visual Stage (7 Cols) */}
                    <div className="md:col-span-7 flex flex-col gap-4">
                      
                      {/* Connection Stage Diagram */}
                      <div className="flex-1 bg-zinc-950 rounded-xl p-5 border border-zinc-850 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
                        
                        {/* Interactive flow line animations */}
                        <div className="flex items-center justify-between gap-4 py-6">
                          
                          {/* Host Device User A Node */}
                          <div className="flex flex-col items-center gap-2 text-center z-10 w-24">
                            <div className={`h-14 w-14 rounded-full border flex items-center justify-center shadow-lg transition-all duration-300 ${
                              simulationStatus === "CONNECTED" ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-emerald-500/10" :
                              simulationStatus === "AUTHENTICATING" ? "bg-amber-500/10 border-amber-500 text-amber-400 animate-pulse" :
                              "bg-zinc-900 border-zinc-800 text-zinc-500"
                            }`}>
                              <Smartphone className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-zinc-200">Host (User A)</p>
                              <span className="text-[9px] font-mono text-zinc-500 block">MCC: {hostMCC}</span>
                            </div>
                          </div>

                          {/* Interactive data pipeline linking nodes */}
                          <div className="flex-1 flex flex-col items-center justify-center relative px-2">
                            {simulationStatus === "CONNECTED" ? (
                              <>
                                <span className={`text-[9px] font-mono font-bold mb-1.5 animate-pulse ${activePeersCount > 3 ? "text-amber-500" : "text-emerald-400"}`}>
                                  {activePeersCount > 3 ? "THROTTLED TUNNEL" : "ACTIVE TUNNELS"}
                                </span>
                                <div className="flex flex-col gap-2.5 w-full">
                                  {Array.from({ length: activePeersCount }).map((_, idx) => (
                                    <div key={idx} className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
                                      <div className={`h-full animate-[pulse_1s_infinite] rounded-full ${idx >= 3 ? "bg-amber-500 w-1/3" : "bg-emerald-500 w-3/4"}`} />
                                    </div>
                                  ))}
                                </div>
                              </>
                            ) : simulationStatus === "AD_PAUSE" ? (
                              <>
                                <span className="text-[10px] font-mono text-red-500 font-bold mb-1 flex items-center gap-1">
                                  <AlertTriangle className="h-3 w-3" /> STREAM PAUSED
                                </span>
                                <div className="h-1.5 w-full bg-red-950 rounded-full border border-red-900/60" />
                              </>
                            ) : (
                              <>
                                <span className="text-[10px] font-mono text-zinc-500 font-bold mb-1">
                                  OFFLINE
                                </span>
                                <div className="h-1.5 w-full bg-zinc-900 rounded-full border border-zinc-850" />
                              </>
                            )}
                          </div>

                          {/* Client Devices stack representing multiple active peers */}
                          <div className="flex flex-col gap-2.5 z-10 w-44 max-h-[220px] overflow-y-auto pr-1">
                            {Array.from({ length: activePeersCount }).map((_, index) => {
                              const peerLetter = String.fromCharCode(66 + index); // B, C, D, E, F
                              const isThrottled = index >= 3;
                              const isConnected = simulationStatus === "CONNECTED" || simulationStatus === "AUTHENTICATING" || simulationStatus === "AD_PAUSE";
                              const currentDbm = peerSignals[index] ?? -60;
                              const currentRtt = peerLatencies[index] ?? (activePeersCount > 3 ? 125 : 18);

                              return (
                                <div key={index} className="flex items-center gap-2 bg-zinc-900/80 p-2 rounded-lg border border-zinc-800/60 shadow-sm transition-all">
                                  <div className={`h-8 w-8 shrink-0 rounded-full border flex items-center justify-center shadow-md transition-all duration-300 ${
                                    isConnected 
                                      ? simulationStatus === "AUTHENTICATING" 
                                        ? "bg-amber-500/10 border-amber-500/60 text-amber-400 animate-pulse"
                                        : isThrottled 
                                          ? "bg-rose-500/10 border-rose-500/60 text-rose-400" 
                                          : "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                                      : "bg-zinc-900 border-zinc-800 text-zinc-500"
                                  }`}>
                                    <Smartphone className="h-4 w-4" />
                                  </div>
                                  <div className="text-left min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1">
                                      <p className="text-[10px] font-semibold text-zinc-200 truncate">Peer {peerLetter}</p>
                                      <div className="flex items-center gap-1">
                                        {renderSignalBars(currentDbm, isConnected && simulationStatus !== "AUTHENTICATING")}
                                      </div>
                                    </div>
                                    <div className="flex items-center justify-between text-[8px] font-mono mt-1 gap-1">
                                      {isConnected ? (
                                        simulationStatus === "AUTHENTICATING" ? (
                                          <span className="text-amber-500">Auth...</span>
                                        ) : isThrottled ? (
                                          <span className="text-rose-400 font-bold">Throttled</span>
                                        ) : (
                                          <span className="text-emerald-400">Active</span>
                                        )
                                      ) : (
                                        <span className="text-zinc-500">Offline</span>
                                      )}
                                      <div className="flex items-center gap-1 shrink-0">
                                        {renderRttBadge(currentRtt, isConnected && simulationStatus !== "AUTHENTICATING", isThrottled)}
                                        {renderSignalBadge(currentDbm, isConnected && simulationStatus !== "AUTHENTICATING")}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive Overlay modal when Ad block hits */}
                        <AnimatePresence>
                          {simulationStatus === "AD_PAUSE" && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="absolute inset-0 bg-zinc-950/95 flex flex-col items-center justify-center text-center p-6 z-20"
                            >
                              <div className="h-12 w-12 rounded-full bg-red-500/10 border border-red-500 flex items-center justify-center text-red-500 mb-3 animate-bounce">
                                <Video className="h-6 w-6" />
                              </div>
                              <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded uppercase">
                                Mandatory 20-Minute Ad Gate
                              </span>
                              <h4 className="text-sm font-bold text-white uppercase tracking-wider mt-2">
                                User B: Full-Screen Video Ad
                              </h4>
                              <p className="text-xs text-zinc-400 max-w-sm mt-1.5 leading-relaxed">
                                <span className="font-semibold text-zinc-200">UserBTimerService</span> has halted the P2P data stream. User B must complete the video ad to unlock the next 20-minute session.
                              </p>

                              {/* Simulated Video Ad Player Container */}
                              <div className="mt-4 bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 flex flex-col gap-3 max-w-sm w-full shadow-2xl">
                                <div className="relative aspect-video w-full bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800 flex flex-col justify-between p-3">
                                  <div className="flex items-center justify-between z-10">
                                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded border border-zinc-700/60">
                                      <span className="bg-amber-500 text-black text-[8px] font-extrabold px-1 rounded">AD</span>
                                      <span className="text-[10px] font-semibold text-zinc-200">ZapLink Video Sponsor</span>
                                    </div>
                                    <div className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded text-[10px] font-mono text-zinc-300">
                                      <Volume2 className="h-3 w-3 text-amber-400" />
                                      <span>0:0{5 - adVideoSeconds} / 0:05</span>
                                    </div>
                                  </div>

                                  <div className="my-auto flex flex-col items-center justify-center gap-1.5 z-10">
                                    <PlayCircle className="h-8 w-8 text-amber-400 animate-pulse" />
                                    <p className="text-[11px] font-bold text-white">Stream Optimizer Pro HD</p>
                                    <p className="text-[9px] text-zinc-400">High-speed P2P node acceleration</p>
                                  </div>

                                  {/* Progress bar */}
                                  <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden z-10">
                                    <div 
                                      className="bg-amber-400 h-full transition-all duration-1000 ease-linear"
                                      style={{ width: `${((5 - adVideoSeconds) / 5) * 100}%` }}
                                    />
                                  </div>

                                  {/* Ambient background glow */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-amber-500/10 via-transparent to-black/60" />
                                </div>

                                <div className="flex items-center justify-between gap-2">
                                  {adVideoSeconds > 0 ? (
                                    <div className="flex items-center justify-between w-full gap-2">
                                      <span className="text-[11px] font-mono text-zinc-400">
                                        Ad completes in: <span className="font-bold text-amber-400">{adVideoSeconds}s</span>
                                      </span>
                                      <button
                                        onClick={handleDismissAd}
                                        className="text-[10px] text-zinc-500 hover:text-zinc-300 underline font-mono"
                                      >
                                        Skip Video (Fast-Track)
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      onClick={handleDismissAd}
                                      className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold rounded-lg transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5"
                                    >
                                      <Check className="h-4 w-4 stroke-[3]" /> Claim 20-Min Access & Resume Data Tunnel
                                    </button>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Real-time details about MCC verification */}
                        <div className="border-t border-zinc-850/60 pt-4 mt-auto">
                          <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-2 font-mono">
                            Interactive Verification State
                          </h4>
                          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                            <div className="bg-zinc-900/60 p-2.5 rounded border border-zinc-850 flex items-center justify-between">
                              <span className="text-zinc-500">BorderLock SIM:</span>
                              {mccValidationResult === null ? (
                                <span className="text-zinc-400">UNTESTED</span>
                              ) : mccValidationResult ? (
                                <span className="text-emerald-400 font-bold flex items-center gap-1">
                                  <Unlock className="h-3.5 w-3.5" /> PASSED
                                </span>
                              ) : (
                                <span className="text-red-500 font-bold flex items-center gap-1">
                                  <Lock className="h-3.5 w-3.5" /> BLOCKED
                                </span>
                              )}
                            </div>
                            <div className="bg-zinc-900/60 p-2.5 rounded border border-zinc-850 flex items-center justify-between">
                              <span className="text-zinc-500">Socket Port:</span>
                              <span className="text-zinc-200">8080 (TCP)</span>
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Simulated Live Device Logs Console */}
                      <div className="h-44 bg-zinc-950 rounded-xl border border-zinc-850 flex flex-col overflow-hidden">
                        <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-850/80 flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-zinc-400 tracking-wider">
                            ANDROID LOGCAT CONSOLE (ZAPLINK CORE)
                          </span>
                          <button
                            onClick={() => setLogs([])}
                            className="text-[10px] text-zinc-500 hover:text-zinc-300 transition-colors font-mono uppercase font-semibold"
                          >
                            Clear Logs
                          </button>
                        </div>
                        <div className="p-3 overflow-y-auto flex-1 font-mono text-[11px] leading-relaxed space-y-1.5 select-text">
                          {logs.map((log, index) => {
                            let colorClass = "text-zinc-400";
                            if (log.type === "success") colorClass = "text-emerald-400";
                            if (log.type === "warn") colorClass = "text-amber-400";
                            if (log.type === "error") colorClass = "text-red-400";

                            return (
                              <div key={index} className="flex items-start gap-2">
                                <span className="text-zinc-600 shrink-0 font-medium select-none">{log.time}</span>
                                <span className={colorClass}>{log.text}</span>
                              </div>
                            );
                          })}
                          <div ref={logEndRef} />
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

                {/* 4-Point Explanation Card detailing architectural integration */}
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <h3 className="text-sm font-semibold text-white mb-4">
                    The 4-Point Zap Link Security & Monetization Lifecycle
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-850">
                      <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                        POINT 1
                      </span>
                      <h4 className="text-xs font-bold text-zinc-200 mt-2.5">SIM Location Lock</h4>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                        <span className="font-semibold text-zinc-300">BorderLockValidator</span> extracts country identity MCC from physical SIM slots. Enforces country limits, stopping global data piracy tunnels.
                      </p>
                    </div>

                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-850">
                      <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                        POINT 2
                      </span>
                      <h4 className="text-xs font-bold text-zinc-200 mt-2.5">User B 20m Video Ad Gate</h4>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                        <span className="font-semibold text-zinc-300">UserBTimerService</span> runs a 20-minute countdown for User B. When up, pauses data flow and enforces a mandatory full-screen Video Ad to resume.
                      </p>
                    </div>

                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-850">
                      <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                        POINT 3
                      </span>
                      <h4 className="text-xs font-bold text-zinc-200 mt-2.5">Ad-Gate Shield (Banners Only)</h4>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                        <span className="font-semibold text-zinc-300">ZapLinkAdInterceptor</span> purges web video ads and intrusive popups on websites, keeping only static banner ads to protect bandwidth.
                      </p>
                    </div>

                    <div className="bg-zinc-950/40 p-4 rounded-lg border border-zinc-850">
                      <span className="text-xs font-mono font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                        POINT 4
                      </span>
                      <h4 className="text-xs font-bold text-zinc-200 mt-2.5">Instant Kill Switch</h4>
                      <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed">
                        <span className="font-semibold text-zinc-300">ZapLinkKillSwitch</span> closes the master ServerSocket and socket pools on demand. Prevents data leaks, battery drainage, or thread locks.
                      </p>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* Footer bar */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 px-6 text-center text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Zap Link Core. Android Kotlin App Architecture Reference Hub.</p>
          <div className="flex items-center gap-4 text-zinc-400">
            <span className="hover:text-amber-500 transition-colors cursor-pointer">Security Audited</span>
            <span>•</span>
            <span className="hover:text-amber-500 transition-colors cursor-pointer">SDK 34 Ready</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
