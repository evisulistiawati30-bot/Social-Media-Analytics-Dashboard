import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const followerData = [
  { month: "Jan", Instagram: 6000, TikTok: 3100, Twitter: 1800 },
  { month: "Feb", Instagram: 4800, TikTok: 3900, Twitter: 2100 },
  { month: "Mar", Instagram: 5300, TikTok: 5200, Twitter: 2300 },
  { month: "Apr", Instagram: 6100, TikTok: 7800, Twitter: 2500 },
  { month: "May", Instagram: 7200, TikTok: 11200, Twitter: 2900 },
  { month: "Jun", Instagram: 8900, TikTok: 15600, Twitter: 3400 },
];

const engagementData = [
  { platform: "Instagram", Likes: 4200, Comments: 830, Shares: 560 },
  { platform: "TikTok", Likes: 9800, Comments: 1200, Shares: 3400 },
  { platform: "Twitter", Likes: 1100, Comments: 430, Shares: 890 },
];

const recentPosts = [
  { id: 1, platform: "TikTok", content: "Morning routine vlog ✨", date: "May 25", likes: 3420, comments: 287, reach: "48.2K" },
  { id: 2, platform: "Instagram", content: "UI Design tips 🎨", date: "May 24", likes: 1830, comments: 142, reach: "22.1K" },
  { id: 3, platform: "Twitter", content: "Web3 beginner mistakes", date: "May 23", likes: 892, comments: 341, reach: "15.8K" },
  { id: 4, platform: "TikTok", content: "Coding as a student 💻", date: "May 22", likes: 5210, comments: 493, reach: "71.4K" },
  { id: 5, platform: "Instagram", content: "Figma redesign timelapse", date: "May 21", likes: 2140, comments: 198, reach: "31.6K" },
];

const platformColors = { Instagram: "#E1306C", TikTok: "#00f2ea", Twitter: "#1DA1F2" };
const platformIcons = { Instagram: "📸", TikTok: "🎵", Twitter: "🐦" };

export default function App() {
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const textColor = dark ? "#fff" : "#111";
  const subText = dark ? "rgba(255,255,255,0.5)" : "#777";
  const cardBg = dark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.9)";
  const cardBorder = dark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.07)";

  return (
    <div style={{
      minHeight: "100vh",
      background: dark ? "linear-gradient(135deg, #0a0e1a, #0d1b2a)" : "linear-gradient(135deg, #f0f4ff, #e8f0fe)",
      color: textColor,
      fontFamily: "sans-serif",
    }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; }`}</style>

      {/* Header */}
      <div style={{ padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: cardBorder }}>
        <h1 style={{ fontSize: "20px", fontWeight: "700" }}>📊 SocialPulse</h1>
        <button onClick={() => setDark(!dark)} style={{ background: "none", border: cardBorder, borderRadius: "8px", padding: "8px 16px", color: textColor, cursor: "pointer" }}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <div style={{ padding: "32px", maxWidth: "1100px", margin: "0 auto" }}>

        {/* Welcome */}
        <h2 style={{ fontSize: "28px", fontWeight: "800", marginBottom: "6px" }}>Good morning, Cherieby 🍒! 👋</h2>
        <p style={{ color: subText, marginBottom: "28px" }}>Here's how your content is performing.</p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
          {["overview", "growth", "engagement"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: "8px 20px", borderRadius: "20px", fontSize: "13px", cursor: "pointer",
              color: activeTab === tab ? "#fff" : subText,
              background: activeTab === tab ? "linear-gradient(135deg, #63b3ed, #9f7aea)" : cardBg,
              border: cardBorder, textTransform: "capitalize",
            }}>{tab}</button>
          ))}
        </div>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "24px" }}>
          {[
            { label: "Total Followers", value: "29.4K", change: "+18.2%", icon: "👥" },
            { label: "Total Reach", value: "189.1K", change: "+24.7%", icon: "📡" },
            { label: "Avg Engagement", value: "6.8%", change: "+3.1%", icon: "💬" },
            { label: "Posts This Month", value: "23", change: "-4.2%", icon: "📝" },
          ].map(card => (
            <div key={card.label} style={{ background: cardBg, border: cardBorder, borderRadius: "16px", padding: "20px" }}>
              <p style={{ color: subText, fontSize: "12px", marginBottom: "8px" }}>{card.label}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontSize: "26px", fontWeight: "700" }}>{card.value}</p>
                <span style={{ fontSize: "24px" }}>{card.icon}</span>
              </div>
              <p style={{ fontSize: "12px", color: card.change.startsWith("+") ? "#4ade80" : "#f87171", marginTop: "6px" }}>{card.change} this month</p>
            </div>
          ))}
        </div>

        {/* Line Chart */}
        {(activeTab === "overview" || activeTab === "growth") && (
          <div style={{ background: cardBg, border: cardBorder, borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ marginBottom: "20px" }}>Follower Growth</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={followerData}>
                <CartesianGrid strokeDasharray="3 3" stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"} />
                <XAxis dataKey="month" stroke={subText} tick={{ fontSize: 12 }} />
                <YAxis stroke={subText} tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: dark ? "#0d1b2a" : "#fff", border: cardBorder, borderRadius: "10px", color: textColor }} />
                <Line type="monotone" dataKey="Instagram" stroke="#E1306C" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="TikTok" stroke="#00f2ea" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="Twitter" stroke="#1DA1F2" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Bar Chart */}
        {(activeTab === "overview" || activeTab === "engagement") && (
          <div style={{ background: cardBg, border: cardBorder, borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ marginBottom: "20px" }}>Engagement by Platform</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"} />
                <XAxis dataKey="platform" stroke={subText} tick={{ fontSize: 12 }} />
                <YAxis stroke={subText} tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: dark ? "#0d1b2a" : "#fff", border: cardBorder, borderRadius: "10px", color: textColor }} />
                <Bar dataKey="Likes" fill="#9f7aea" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Comments" fill="#63b3ed" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Shares" fill="#4ade80" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Recent Posts */}
        <div style={{ background: cardBg, border: cardBorder, borderRadius: "16px", padding: "24px" }}>
          <h3 style={{ marginBottom: "20px" }}>Recent Posts</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Platform", "Content", "Date", "Likes", "Comments", "Reach"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: "11px", color: subText, textTransform: "uppercase", borderBottom: cardBorder }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentPosts.map(post => (
                  <tr key={post.id}>
                    <td style={{ padding: "12px" }}>
                      <span style={{ color: platformColors[post.platform], fontSize: "13px", fontWeight: "600" }}>
                        {platformIcons[post.platform]} {post.platform}
                      </span>
                    </td>
                    <td style={{ padding: "12px", fontSize: "13px" }}>{post.content}</td>
                    <td style={{ padding: "12px", fontSize: "12px", color: subText }}>{post.date}</td>
                    <td style={{ padding: "12px", fontSize: "13px", color: "#9f7aea", fontWeight: "600" }}>{post.likes.toLocaleString()}</td>
                    <td style={{ padding: "12px", fontSize: "13px", color: "#63b3ed", fontWeight: "600" }}>{post.comments}</td>
                    <td style={{ padding: "12px", fontSize: "13px", color: "#4ade80", fontWeight: "600" }}>{post.reach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p style={{ textAlign: "center", color: subText, fontSize: "11px", marginTop: "32px" }}>
          SocialPulse · Built with React + Recharts · by Evi Sulistia Wati
        </p>
      </div>
    </div>
  );
}
