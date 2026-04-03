import { useState, useEffect, useCallback, useRef } from "react";

const IPL_TEAMS = [
  { id: "csk", name: "Chennai Super Kings", short: "CSK", color: "#F5C518", bg: "#1A237E", emoji: "🦁" },
  { id: "mi", name: "Mumbai Indians", short: "MI", color: "#00B4D8", bg: "#003087", emoji: "🔵" },
  { id: "rcb", name: "Royal Challengers Bengaluru", short: "RCB", color: "#EC1C24", bg: "#1A1A1A", emoji: "🔴" },
  { id: "kkr", name: "Kolkata Knight Riders", short: "KKR", color: "#F5C518", bg: "#3A0CA3", emoji: "🟣" },
  { id: "dc", name: "Delhi Capitals", short: "DC", color: "#17C1E8", bg: "#004C93", emoji: "🔷" },
  { id: "srh", name: "Sunrisers Hyderabad", short: "SRH", color: "#F5C518", bg: "#F4511E", emoji: "🌅" },
  { id: "rr", name: "Rajasthan Royals", short: "RR", color: "#FF69B4", bg: "#254AA5", emoji: "💗" },
  { id: "pbks", name: "Punjab Kings", short: "PBKS", color: "#ED1C24", bg: "#AA002B", emoji: "🦁" },
  { id: "gt", name: "Gujarat Titans", short: "GT", color: "#1C4587", bg: "#001B5E", emoji: "⚡" },
  { id: "lsg", name: "Lucknow Super Giants", short: "LSG", color: "#A4C400", bg: "#06283D", emoji: "🟢" },
];

const PLAYERS = [
  // Batsmen
  { id: 1, name: "Virat Kohli", role: "Batsman", country: "India", basePrice: 20, rating: 98 },
  { id: 2, name: "Rohit Sharma", role: "Batsman", country: "India", basePrice: 18, rating: 96 },
  { id: 3, name: "KL Rahul", role: "Batsman/WK", country: "India", basePrice: 17, rating: 94 },
  { id: 4, name: "Shubman Gill", role: "Batsman", country: "India", basePrice: 14, rating: 92 },
  { id: 5, name: "Faf du Plessis", role: "Batsman", country: "SA", basePrice: 12, rating: 90 },
  { id: 6, name: "David Warner", role: "Batsman", country: "Australia", basePrice: 13, rating: 89 },
  { id: 7, name: "Jos Buttler", role: "Batsman/WK", country: "England", basePrice: 15, rating: 93 },
  { id: 8, name: "Quinton de Kock", role: "WK-Batsman", country: "SA", basePrice: 10, rating: 87 },
  { id: 9, name: "Sanju Samson", role: "WK-Batsman", country: "India", basePrice: 14, rating: 88 },
  { id: 10, name: "Suryakumar Yadav", role: "Batsman", country: "India", basePrice: 16, rating: 95 },
  { id: 11, name: "Glenn Maxwell", role: "All-rounder", country: "Australia", basePrice: 14, rating: 91 },
  { id: 12, name: "MS Dhoni", role: "WK-Batsman", country: "India", basePrice: 16, rating: 94 },
  // All-rounders
  { id: 13, name: "Hardik Pandya", role: "All-rounder", country: "India", basePrice: 15, rating: 93 },
  { id: 14, name: "Ben Stokes", role: "All-rounder", country: "England", basePrice: 16, rating: 93 },
  { id: 15, name: "Ravindra Jadeja", role: "All-rounder", country: "India", basePrice: 16, rating: 92 },
  { id: 16, name: "Marcus Stoinis", role: "All-rounder", country: "Australia", basePrice: 9, rating: 85 },
  { id: 17, name: "Sam Curran", role: "All-rounder", country: "England", basePrice: 10, rating: 84 },
  { id: 18, name: "Liam Livingstone", role: "All-rounder", country: "England", basePrice: 11, rating: 86 },
  { id: 19, name: "Nitish Kumar Reddy", role: "All-rounder", country: "India", basePrice: 8, rating: 80 },
  { id: 20, name: "Axar Patel", role: "All-rounder", country: "India", basePrice: 9, rating: 82 },
  // Bowlers
  { id: 21, name: "Jasprit Bumrah", role: "Bowler", country: "India", basePrice: 18, rating: 99 },
  { id: 22, name: "Mohammed Shami", role: "Bowler", country: "India", basePrice: 13, rating: 91 },
  { id: 23, name: "Pat Cummins", role: "Bowler", country: "Australia", basePrice: 20, rating: 96 },
  { id: 24, name: "Kagiso Rabada", role: "Bowler", country: "SA", basePrice: 14, rating: 93 },
  { id: 25, name: "Trent Boult", role: "Bowler", country: "NZ", basePrice: 13, rating: 90 },
  { id: 26, name: "Rashid Khan", role: "Bowler", country: "Afghanistan", basePrice: 15, rating: 96 },
  { id: 27, name: "Yuzvendra Chahal", role: "Bowler", country: "India", basePrice: 10, rating: 87 },
  { id: 28, name: "Sunil Narine", role: "All-rounder", country: "WI", basePrice: 14, rating: 89 },
  { id: 29, name: "Mitchell Starc", role: "Bowler", country: "Australia", basePrice: 24, rating: 94 },
  { id: 30, name: "Arshdeep Singh", role: "Bowler", country: "India", basePrice: 9, rating: 85 },
  { id: 31, name: "T Natarajan", role: "Bowler", country: "India", basePrice: 7, rating: 78 },
  { id: 32, name: "Wanindu Hasaranga", role: "Bowler", country: "SL", basePrice: 10, rating: 84 },
  { id: 33, name: "Andre Russell", role: "All-rounder", country: "WI", basePrice: 12, rating: 88 },
  { id: 34, name: "Rishabh Pant", role: "WK-Batsman", country: "India", basePrice: 16, rating: 92 },
  { id: 35, name: "Ishan Kishan", role: "WK-Batsman", country: "India", basePrice: 11, rating: 83 },
  { id: 36, name: "Mayank Agarwal", role: "Batsman", country: "India", basePrice: 7, rating: 76 },
  { id: 37, name: "Devon Conway", role: "Batsman/WK", country: "NZ", basePrice: 9, rating: 82 },
  { id: 38, name: "Travis Head", role: "Batsman", country: "Australia", basePrice: 12, rating: 88 },
  { id: 39, name: "Heinrich Klaasen", role: "WK-Batsman", country: "SA", basePrice: 11, rating: 86 },
  { id: 40, name: "Nicholas Pooran", role: "WK-Batsman", country: "WI", basePrice: 8, rating: 81 },
  { id: 41, name: "Rinku Singh", role: "Batsman", country: "India", basePrice: 8, rating: 80 },
  { id: 42, name: "Tilak Varma", role: "Batsman", country: "India", basePrice: 8, rating: 79 },
  { id: 43, name: "Yashasvi Jaiswal", role: "Batsman", country: "India", basePrice: 10, rating: 86 },
  { id: 44, name: "Rachin Ravindra", role: "All-rounder", country: "NZ", basePrice: 9, rating: 81 },
  { id: 45, name: "Phil Salt", role: "Batsman/WK", country: "England", basePrice: 8, rating: 80 },
  { id: 46, name: "Shamar Joseph", role: "Bowler", country: "WI", basePrice: 6, rating: 75 },
  { id: 47, name: "Maheesh Theekshana", role: "Bowler", country: "SL", basePrice: 6, rating: 76 },
  { id: 48, name: "Josh Hazlewood", role: "Bowler", country: "Australia", basePrice: 11, rating: 87 },
  { id: 49, name: "Deepak Chahar", role: "Bowler", country: "India", basePrice: 7, rating: 77 },
  { id: 50, name: "Bhuvneshwar Kumar", role: "Bowler", country: "India", basePrice: 8, rating: 79 },
];

const PURSE = 500;
const TEAM_SIZE = 15;
const BID_TIMER = 30;
const POLL_INTERVAL = 2000;

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function getRoleColor(role) {
  if (role.includes("Batsman") && !role.includes("All")) return "#0ea5e9";
  if (role.includes("Bowler")) return "#f97316";
  if (role.includes("All-rounder")) return "#8b5cf6";
  if (role.includes("WK")) return "#10b981";
  return "#6b7280";
}

export default function IPLAuction() {
  const [screen, setScreen] = useState("home");
  const [roomCode, setRoomCode] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [myName, setMyName] = useState("");
  const [myId, setMyId] = useState("");
  const [myTeamId, setMyTeamId] = useState(null);
  const [gameState, setGameState] = useState(null);
  const [localBid, setLocalBid] = useState("");
  const [timer, setTimer] = useState(BID_TIMER);
  const [notification, setNotification] = useState("");
  const [activeTab, setActiveTab] = useState("auction");
  const pollRef = useRef(null);
  const timerRef = useRef(null);
  const lastBidRef = useRef(null);

  const notify = (msg, duration = 3000) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), duration);
  };

  const saveState = async (state) => {
    try {
      await window.storage.set(`room_${state.roomCode}`, JSON.stringify(state), true);
    } catch (e) {}
  };

  const loadState = useCallback(async (code) => {
    try {
      const result = await window.storage.get(`room_${code}`, true);
      if (result) return JSON.parse(result.value);
    } catch (e) {}
    return null;
  }, []);

  const createRoom = async () => {
    if (!myName.trim()) return notify("Enter your name!");
    const code = generateRoomCode();
    const id = `user_${Date.now()}`;
    const state = {
      roomCode: code,
      phase: "lobby",
      players: [{ id, name: myName.trim(), teamId: null, purse: PURSE, squad: [], isHost: true }],
      currentPlayerIdx: 0,
      currentBid: null,
      soldPlayers: [],
      unsoldPlayers: [],
      auctionLog: [],
      createdAt: Date.now(),
      lastUpdated: Date.now(),
    };
    await saveState(state);
    setRoomCode(code);
    setMyId(id);
    setGameState(state);
    setScreen("lobby");
  };

  const joinRoom = async () => {
    if (!myName.trim()) return notify("Enter your name!");
    if (!inputCode.trim()) return notify("Enter a room code!");
    const code = inputCode.trim().toUpperCase();
    const state = await loadState(code);
    if (!state) return notify("Room not found!");
    if (state.phase !== "lobby") return notify("Auction already started!");
    if (state.players.length >= 10) return notify("Room is full (10/10)!");
    const id = `user_${Date.now()}`;
    state.players.push({ id, name: myName.trim(), teamId: null, purse: PURSE, squad: [], isHost: false });
    state.lastUpdated = Date.now();
    await saveState(state);
    setRoomCode(code);
    setMyId(id);
    setGameState(state);
    setScreen("lobby");
  };

  const selectTeam = async (teamId) => {
    const state = await loadState(roomCode);
    if (!state) return;
    const taken = state.players.some(p => p.teamId === teamId);
    if (taken) return notify("Team already taken!");
    const updated = { ...state, players: state.players.map(p => p.id === myId ? { ...p, teamId } : p), lastUpdated: Date.now() };
    await saveState(updated);
    setMyTeamId(teamId);
    setGameState(updated);
  };

  const startAuction = async () => {
    const state = await loadState(roomCode);
    if (!state) return;
    const me = state.players.find(p => p.id === myId);
    if (!me?.isHost) return notify("Only host can start!");
    if (state.players.some(p => !p.teamId)) return notify("All players must select a team first!");
    if (state.players.length < 2) return notify("Need at least 2 players!");
    const shuffled = [...PLAYERS].sort(() => Math.random() - 0.5);
    const updated = {
      ...state,
      phase: "auction",
      playerQueue: shuffled.map(p => p.id),
      currentPlayerIdx: 0,
      currentBid: {
        playerId: shuffled[0].id,
        amount: shuffled[0].basePrice,
        leaderId: null,
        leaderName: null,
        startTime: Date.now(),
        timerEnd: Date.now() + BID_TIMER * 1000,
      },
      lastUpdated: Date.now(),
    };
    await saveState(updated);
    setGameState(updated);
    setScreen("auction");
  };

  const placeBid = async () => {
    const bidAmount = parseFloat(localBid);
    if (!bidAmount || isNaN(bidAmount)) return notify("Enter a valid bid!");
    const state = await loadState(roomCode);
    if (!state || !state.currentBid) return;
    const me = state.players.find(p => p.id === myId);
    if (!me) return;
    if (me.squad.length >= TEAM_SIZE) return notify("Your squad is full (15/15)!");
    if (bidAmount <= state.currentBid.amount) return notify(`Bid must be higher than ₹${state.currentBid.amount}Cr!`);
    if (bidAmount > me.purse) return notify(`Insufficient funds! You have ₹${me.purse}Cr`);
    const updated = {
      ...state,
      currentBid: {
        ...state.currentBid,
        amount: bidAmount,
        leaderId: myId,
        leaderName: me.name,
        timerEnd: Date.now() + BID_TIMER * 1000,
      },
      lastUpdated: Date.now(),
    };
    await saveState(updated);
    setGameState(updated);
    setLocalBid("");
    notify(`Bid placed: ₹${bidAmount}Cr!`);
  };

  const advanceAuction = useCallback(async (state) => {
    if (!state.currentBid || state.phase !== "auction") return;
    const { currentBid, playerQueue, currentPlayerIdx } = state;
    let newSold = [...state.soldPlayers];
    let newUnsold = [...state.unsoldPlayers];
    let newPlayers = [...state.players];
    let newLog = [...(state.auctionLog || [])];
    const player = PLAYERS.find(p => p.id === currentBid.playerId);

    if (currentBid.leaderId) {
      newPlayers = newPlayers.map(p => {
        if (p.id === currentBid.leaderId) {
          return { ...p, purse: Math.round((p.purse - currentBid.amount) * 10) / 10, squad: [...p.squad, currentBid.playerId] };
        }
        return p;
      });
      newSold.push({ playerId: currentBid.playerId, soldTo: currentBid.leaderId, soldFor: currentBid.amount, soldToName: currentBid.leaderName });
      newLog.unshift(`✅ ${player?.name} SOLD to ${currentBid.leaderName} for ₹${currentBid.amount}Cr`);
    } else {
      newUnsold.push(currentBid.playerId);
      newLog.unshift(`❌ ${player?.name} went UNSOLD`);
    }

    const nextIdx = currentPlayerIdx + 1;
    if (nextIdx >= playerQueue.length) {
      const updated = { ...state, phase: "finished", players: newPlayers, soldPlayers: newSold, unsoldPlayers: newUnsold, currentBid: null, auctionLog: newLog, lastUpdated: Date.now() };
      await saveState(updated);
      setGameState(updated);
      return;
    }

    const nextPlayerId = playerQueue[nextIdx];
    const nextPlayer = PLAYERS.find(p => p.id === nextPlayerId);
    const updated = {
      ...state,
      players: newPlayers,
      soldPlayers: newSold,
      unsoldPlayers: newUnsold,
      currentPlayerIdx: nextIdx,
      currentBid: {
        playerId: nextPlayerId,
        amount: nextPlayer.basePrice,
        leaderId: null,
        leaderName: null,
        startTime: Date.now(),
        timerEnd: Date.now() + BID_TIMER * 1000,
      },
      auctionLog: newLog,
      lastUpdated: Date.now(),
    };
    await saveState(updated);
    setGameState(updated);
  }, []);

  useEffect(() => {
    if (screen !== "auction" && screen !== "lobby") return;
    pollRef.current = setInterval(async () => {
      const state = await loadState(roomCode);
      if (!state) return;
      if (state.lastUpdated !== gameState?.lastUpdated) {
        setGameState(state);
        if (state.phase === "auction" && screen === "lobby") setScreen("auction");
        if (state.phase === "finished") setScreen("results");
      }
      if (state.phase === "auction" && state.currentBid) {
        const timeLeft = Math.max(0, Math.ceil((state.currentBid.timerEnd - Date.now()) / 1000));
        setTimer(timeLeft);
        const bidKey = `${state.currentBid.playerId}_${state.currentBid.amount}`;
        if (timeLeft === 0 && lastBidRef.current !== bidKey) {
          lastBidRef.current = bidKey;
          const me = state.players.find(p => p.id === myId);
          if (me?.isHost) {
            await advanceAuction(state);
          }
        }
      }
    }, POLL_INTERVAL);
    return () => clearInterval(pollRef.current);
  }, [screen, roomCode, gameState, myId, loadState, advanceAuction]);

  const myPlayer = gameState?.players?.find(p => p.id === myId);
  const myTeam = IPL_TEAMS.find(t => t.id === myTeamId);
  const currentBidPlayer = gameState?.currentBid ? PLAYERS.find(p => p.id === gameState.currentBid.playerId) : null;

  // =================== SCREENS ===================

  if (screen === "home") return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif", padding: "20px" }}>
      <div style={{ width: "100%", maxWidth: 480, textAlign: "center" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>🏏</div>
          <h1 style={{ fontSize: 42, fontWeight: 900, color: "#fff", margin: 0, letterSpacing: "-1px", textShadow: "0 0 40px rgba(245,197,24,0.5)" }}>IPL AUCTION</h1>
          <p style={{ color: "#a78bfa", fontSize: 14, marginTop: 6, letterSpacing: 4, textTransform: "uppercase" }}>Multiplayer Bidding Arena</p>
        </div>
        <div style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", borderRadius: 20, padding: 32, border: "1px solid rgba(255,255,255,0.1)" }}>
          <input value={myName} onChange={e => setMyName(e.target.value)} placeholder="Your Name" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: 16, marginBottom: 16, boxSizing: "border-box", outline: "none" }} />
          <button onClick={createRoom} style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #F5C518, #ff6b35)", color: "#1a1a1a", fontSize: 17, fontWeight: 700, cursor: "pointer", marginBottom: 12, letterSpacing: 0.5 }}>
            🏟️ Create Auction Room
          </button>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input value={inputCode} onChange={e => setInputCode(e.target.value.toUpperCase())} placeholder="ROOM CODE" style={{ flex: 1, padding: "14px 16px", borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: 16, outline: "none", letterSpacing: 3, textAlign: "center" }} maxLength={6} />
            <button onClick={joinRoom} style={{ padding: "14px 20px", borderRadius: 12, border: "1.5px solid rgba(245,197,24,0.5)", background: "transparent", color: "#F5C518", fontSize: 16, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>Join →</button>
          </div>
        </div>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 16 }}>Up to 10 players • 500 Cr purse each • 15 player squads</p>
      </div>
      {notification && <div style={{ position: "fixed", bottom: 30, left: "50%", transform: "translateX(-50%)", background: "#F5C518", color: "#1a1a1a", padding: "12px 24px", borderRadius: 30, fontWeight: 700, fontSize: 14, zIndex: 999, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>{notification}</div>}
    </div>
  );

  if (screen === "lobby") {
    const takenTeamIds = (gameState?.players || []).map(p => p.teamId).filter(Boolean);
    const isHost = myPlayer?.isHost;
    const allReady = gameState?.players?.length >= 2 && gameState?.players?.every(p => p.teamId);
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", fontFamily: "'Segoe UI', sans-serif", padding: "20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 900, margin: 0 }}>🏏 Auction Lobby</h2>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 10, background: "rgba(245,197,24,0.15)", border: "1px solid rgba(245,197,24,0.4)", borderRadius: 30, padding: "8px 20px" }}>
              <span style={{ color: "#ccc", fontSize: 13 }}>Room Code:</span>
              <span style={{ color: "#F5C518", fontSize: 22, fontWeight: 900, letterSpacing: 4 }}>{roomCode}</span>
            </div>
            <p style={{ color: "#a78bfa", fontSize: 13, marginTop: 6 }}>{gameState?.players?.length || 0}/10 players joined</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
            <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: 20, border: "1px solid rgba(255,255,255,0.1)" }}>
              <h3 style={{ color: "#F5C518", fontSize: 15, fontWeight: 700, margin: "0 0 14px", textTransform: "uppercase", letterSpacing: 1 }}>Players Joined</h3>
              {gameState?.players?.map((p, i) => {
                const t = IPL_TEAMS.find(t => t.id === p.teamId);
                return (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ width: 30, height: 30, borderRadius: "50%", background: t ? t.bg : "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, border: "2px solid rgba(255,255,255,0.15)" }}>{t ? t.emoji : "👤"}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{p.name} {p.id === myId && <span style={{ color: "#F5C518", fontSize: 11 }}>(You)</span>} {p.isHost && <span style={{ color: "#10b981", fontSize: 11 }}>Host</span>}</div>
                      <div style={{ color: t ? "#a78bfa" : "#6b7280", fontSize: 12 }}>{t ? t.short : "No team selected"}</div>
                    </div>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: p.teamId ? "#10b981" : "#f59e0b" }}></div>
                  </div>
                );
              })}
            </div>

            <div>
              <h3 style={{ color: "#F5C518", fontSize: 15, fontWeight: 700, margin: "0 0 14px", textTransform: "uppercase", letterSpacing: 1 }}>Select Your Team</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {IPL_TEAMS.map(team => {
                  const taken = takenTeamIds.includes(team.id) && team.id !== myTeamId;
                  const mine = team.id === myTeamId;
                  const takenBy = gameState?.players?.find(p => p.teamId === team.id && p.id !== myId);
                  return (
                    <button key={team.id} onClick={() => !taken && selectTeam(team.id)} disabled={taken} style={{ padding: "10px 12px", borderRadius: 12, border: mine ? "2px solid #F5C518" : "1px solid rgba(255,255,255,0.15)", background: mine ? "rgba(245,197,24,0.15)" : taken ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.05)", color: taken ? "#555" : "#fff", cursor: taken ? "not-allowed" : "pointer", display: "flex", flexDirection: "column", alignItems: "flex-start", transition: "all 0.2s", opacity: taken ? 0.5 : 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, width: "100%" }}>
                        <span style={{ fontSize: 18 }}>{team.emoji}</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: mine ? "#F5C518" : "#fff" }}>{team.short}</span>
                        {mine && <span style={{ marginLeft: "auto", fontSize: 10, background: "#F5C518", color: "#000", borderRadius: 4, padding: "2px 5px", fontWeight: 700 }}>YOURS</span>}
                      </div>
                      <div style={{ fontSize: 10, color: taken ? "#555" : "#888", marginTop: 2 }}>{taken ? `Taken by ${takenBy?.name || "someone"}` : team.name.length > 22 ? team.name.substring(0, 22) + "…" : team.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {isHost && (
            <div style={{ textAlign: "center" }}>
              <button onClick={startAuction} disabled={!allReady} style={{ padding: "16px 48px", borderRadius: 14, border: "none", background: allReady ? "linear-gradient(135deg, #F5C518, #ff6b35)" : "rgba(255,255,255,0.1)", color: allReady ? "#1a1a1a" : "#555", fontSize: 18, fontWeight: 900, cursor: allReady ? "pointer" : "not-allowed", letterSpacing: 0.5 }}>
                🚀 Start Auction!
              </button>
              {!allReady && <p style={{ color: "#6b7280", fontSize: 13, marginTop: 8 }}>Waiting for all players to select a team...</p>}
            </div>
          )}
          {!isHost && <p style={{ textAlign: "center", color: "#6b7280", fontSize: 14 }}>⏳ Waiting for host to start the auction...</p>}
        </div>
        {notification && <div style={{ position: "fixed", bottom: 30, left: "50%", transform: "translateX(-50%)", background: "#F5C518", color: "#1a1a1a", padding: "12px 24px", borderRadius: 30, fontWeight: 700, fontSize: 14, zIndex: 999 }}>{notification}</div>}
      </div>
    );
  }

  if (screen === "auction") {
    const bid = gameState?.currentBid;
    const isLeading = bid?.leaderId === myId;
    const mySquadFull = (myPlayer?.squad?.length || 0) >= TEAM_SIZE;
    const timerPct = (timer / BID_TIMER) * 100;
    const timerColor = timer > 15 ? "#10b981" : timer > 8 ? "#f59e0b" : "#ef4444";

    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0f", fontFamily: "'Segoe UI', sans-serif", color: "#fff" }}>
        {/* Header */}
        <div style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 24 }}>🏏</span>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, color: "#F5C518" }}>IPL AUCTION</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Room: {roomCode}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {myTeam && <div style={{ background: myTeam.bg, border: `1.5px solid ${myTeam.color}`, borderRadius: 8, padding: "4px 10px", fontSize: 13, fontWeight: 700, color: myTeam.color }}>{myTeam.short}</div>}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Purse</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }}>₹{myPlayer?.purse?.toFixed(1)}Cr</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Squad</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: mySquadFull ? "#ef4444" : "#fff" }}>{myPlayer?.squad?.length || 0}/15</div>
            </div>
          </div>
        </div>

        {/* Tab Bar */}
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          {["auction", "squads", "log"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "10px", border: "none", background: "none", color: activeTab === tab ? "#F5C518" : "#6b7280", fontSize: 13, fontWeight: activeTab === tab ? 700 : 400, cursor: "pointer", borderBottom: activeTab === tab ? "2px solid #F5C518" : "2px solid transparent", textTransform: "capitalize" }}>
              {tab === "auction" ? "🎯 Auction" : tab === "squads" ? "👥 Squads" : "📋 Log"}
            </button>
          ))}
        </div>

        <div style={{ padding: "16px 16px", maxWidth: 1000, margin: "0 auto" }}>
          {activeTab === "auction" && (
            <div>
              {currentBidPlayer && bid && (
                <div>
                  {/* Timer */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 12, color: "#6b7280" }}>Time remaining</span>
                      <span style={{ fontSize: 16, fontWeight: 700, color: timerColor }}>{timer}s</span>
                    </div>
                    <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3 }}>
                      <div style={{ height: "100%", width: `${timerPct}%`, background: timerColor, borderRadius: 3, transition: "width 1s linear, background 0.3s" }}></div>
                    </div>
                  </div>

                  {/* Player Card */}
                  <div style={{ background: "linear-gradient(135deg, rgba(245,197,24,0.1), rgba(255,107,53,0.05))", border: "1px solid rgba(245,197,24,0.25)", borderRadius: 20, padding: 24, marginBottom: 16, textAlign: "center" }}>
                    <div style={{ display: "inline-block", background: getRoleColor(currentBidPlayer.role), borderRadius: 20, padding: "4px 14px", fontSize: 12, fontWeight: 600, marginBottom: 12, color: "#fff" }}>{currentBidPlayer.role}</div>
                    <div style={{ fontSize: 32, fontWeight: 900, color: "#fff", marginBottom: 4 }}>{currentBidPlayer.name}</div>
                    <div style={{ color: "#888", fontSize: 14, marginBottom: 16 }}>🌍 {currentBidPlayer.country} &nbsp;⭐ Rating: {currentBidPlayer.rating}</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 32 }}>
                      <div>
                        <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Base Price</div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: "#888" }}>₹{currentBidPlayer.basePrice}Cr</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Current Bid</div>
                        <div style={{ fontSize: 28, fontWeight: 900, color: "#F5C518" }}>₹{bid.amount}Cr</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>Leader</div>
                        <div style={{ fontSize: 18, fontWeight: 700, color: isLeading ? "#10b981" : "#a78bfa" }}>{bid.leaderName || "—"}</div>
                      </div>
                    </div>
                    {isLeading && <div style={{ marginTop: 12, background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 8, padding: "8px", color: "#10b981", fontSize: 13, fontWeight: 600 }}>🏆 You're leading the bid!</div>}
                  </div>

                  {/* Bid Input */}
                  {!mySquadFull ? (
                    <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
                      <input type="number" value={localBid} onChange={e => setLocalBid(e.target.value)} placeholder={`Min ₹${bid.amount + 0.5}Cr`} style={{ flex: 1, padding: "14px 16px", borderRadius: 12, border: "1.5px solid rgba(245,197,24,0.3)", background: "rgba(255,255,255,0.05)", color: "#fff", fontSize: 16, outline: "none" }} step="0.5" min={bid.amount + 0.5} />
                      <button onClick={placeBid} style={{ padding: "14px 24px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #F5C518, #ff6b35)", color: "#1a1a1a", fontSize: 16, fontWeight: 900, cursor: "pointer" }}>BID</button>
                    </div>
                  ) : (
                    <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 12, padding: 14, textAlign: "center", marginBottom: 16, color: "#ef4444", fontWeight: 600 }}>Squad full (15/15) — you can only watch now</div>
                  )}

                  {/* Quick bid buttons */}
                  {!mySquadFull && (
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {[bid.amount + 1, bid.amount + 2, bid.amount + 5, bid.amount + 10].map(amt => (
                        <button key={amt} onClick={() => { setLocalBid(String(amt)); }} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)", color: "#ccc", fontSize: 13, cursor: "pointer" }}>+₹{(amt - bid.amount).toFixed(0)}Cr → ₹{amt}Cr</button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Progress */}
              <div style={{ marginTop: 20, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#6b7280", marginBottom: 8 }}>
                  <span>Auction Progress</span>
                  <span>{gameState?.soldPlayers?.length || 0} / {PLAYERS.length} players</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
                  <div style={{ height: "100%", width: `${((gameState?.soldPlayers?.length || 0) / PLAYERS.length) * 100}%`, background: "linear-gradient(90deg, #F5C518, #ff6b35)", borderRadius: 2 }}></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "squads" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
              {gameState?.players?.map(p => {
                const team = IPL_TEAMS.find(t => t.id === p.teamId);
                return (
                  <div key={p.id} style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.id === myId ? "rgba(245,197,24,0.4)" : "rgba(255,255,255,0.08)"}`, borderRadius: 14, padding: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: team?.bg || "#333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `2px solid ${team?.color || "#555"}` }}>{team?.emoji || "?"}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13, color: p.id === myId ? "#F5C518" : "#fff" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#6b7280" }}>{team?.short || "?"} • ₹{p.purse?.toFixed(1)}Cr left</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 6 }}>{p.squad?.length || 0}/15 players</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                      {(p.squad || []).slice(0, 8).map(pid => {
                        const pl = PLAYERS.find(x => x.id === pid);
                        return pl ? <span key={pid} style={{ fontSize: 10, background: "rgba(255,255,255,0.06)", borderRadius: 4, padding: "2px 6px", color: "#ccc" }}>{pl.name.split(" ").pop()}</span> : null;
                      })}
                      {(p.squad?.length || 0) > 8 && <span style={{ fontSize: 10, color: "#6b7280" }}>+{p.squad.length - 8} more</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "log" && (
            <div>
              {(gameState?.auctionLog || []).map((entry, i) => (
                <div key={i} style={{ padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,0.04)", fontSize: 13, color: entry.startsWith("✅") ? "#10b981" : entry.startsWith("❌") ? "#ef4444" : "#ccc" }}>{entry}</div>
              ))}
              {(!gameState?.auctionLog?.length) && <p style={{ color: "#6b7280", textAlign: "center", marginTop: 40 }}>No bids yet...</p>}
            </div>
          )}
        </div>
        {notification && <div style={{ position: "fixed", bottom: 30, left: "50%", transform: "translateX(-50%)", background: "#F5C518", color: "#1a1a1a", padding: "12px 24px", borderRadius: 30, fontWeight: 700, fontSize: 14, zIndex: 999, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>{notification}</div>}
      </div>
    );
  }

  if (screen === "results") {
    const sorted = [...(gameState?.players || [])].sort((a, b) => (b.squad?.length || 0) - (a.squad?.length || 0));
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63)", fontFamily: "'Segoe UI', sans-serif", color: "#fff", padding: 20 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 56 }}>🏆</div>
            <h1 style={{ fontSize: 36, fontWeight: 900, color: "#F5C518", margin: "8px 0 4px" }}>AUCTION COMPLETE!</h1>
            <p style={{ color: "#a78bfa", margin: 0 }}>Room {roomCode} • {gameState?.soldPlayers?.length} players sold</p>
          </div>

          {sorted.map((p, rank) => {
            const team = IPL_TEAMS.find(t => t.id === p.teamId);
            const spent = PURSE - (p.purse || 0);
            return (
              <div key={p.id} style={{ background: rank === 0 ? "linear-gradient(135deg, rgba(245,197,24,0.15), rgba(255,107,53,0.1))" : "rgba(255,255,255,0.04)", border: `1px solid ${rank === 0 ? "rgba(245,197,24,0.4)" : "rgba(255,255,255,0.08)"}`, borderRadius: 16, padding: 20, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: rank === 0 ? "#F5C518" : "#555", minWidth: 40 }}>#{rank + 1}</div>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: team?.bg || "#333", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: `2px solid ${team?.color || "#555"}` }}>{team?.emoji || "?"}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 18 }}>{p.name} {p.id === myId && <span style={{ color: "#F5C518", fontSize: 13 }}>(You)</span>}</div>
                    <div style={{ fontSize: 13, color: "#888" }}>{team?.name || "Unknown"}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#10b981" }}>{p.squad?.length || 0} players</div>
                    <div style={{ fontSize: 13, color: "#888" }}>₹{spent.toFixed(1)}Cr spent</div>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {(p.squad || []).map(pid => {
                    const pl = PLAYERS.find(x => x.id === pid);
                    const soldInfo = gameState?.soldPlayers?.find(s => s.playerId === pid);
                    return pl ? (
                      <span key={pid} style={{ fontSize: 11, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "3px 8px", color: "#ddd" }}>
                        {pl.name} <span style={{ color: "#F5C518" }}>₹{soldInfo?.soldFor}Cr</span>
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            );
          })}

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button onClick={() => { setScreen("home"); setGameState(null); setMyTeamId(null); setRoomCode(""); }} style={{ padding: "14px 36px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #F5C518, #ff6b35)", color: "#1a1a1a", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>🏠 Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
