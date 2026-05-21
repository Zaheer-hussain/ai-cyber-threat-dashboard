import { useState } from "react";
import {
  ShieldAlert,
  Radar,
  Activity,
  AlertTriangle,
  Globe,
  ShieldCheck,
  Lock,
} from "lucide-react";

function App() {
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [score, setScore] = useState(null);
  const [severity, setSeverity] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeThreat = async () => {
    if (!input) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://ai-cyber-threat-backend.onrender.com/api/threat/analyze",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            input,
          }),
        }
      );

      const data = await response.json();

      setAnalysis(data.analysis);
      setScore(data.score);
      setSeverity(data.severity);
    } catch (error) {
      console.log(error);

      setAnalysis("Threat analysis failed.");
      setScore(null);
      setSeverity("");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* HERO SECTION */}

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-cyan-500/10 border border-cyan-500/20 px-5 py-2 rounded-full mb-6">
            <ShieldCheck className="text-cyan-400 w-5 h-5" />
            <span className="text-cyan-300 font-semibold text-sm tracking-wide">
              AI POWERED CYBERSECURITY PLATFORM
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            AI Cyber Threat
            <br />
            Detection Dashboard
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-4xl mx-auto leading-9">
            Intelligent cybersecurity monitoring platform that detects phishing,
            malicious URLs, suspicious IP addresses, malware indicators,
            ransomware patterns, and advanced cyber threats using AI-driven
            threat intelligence.
          </p>
        </div>

        {/* FEATURES */}

        <div className="grid md:grid-cols-3 gap-6 mb-12">

          <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-3xl p-7 hover:border-cyan-500 hover:shadow-cyan-500/10 hover:shadow-2xl transition-all duration-300">
            <div className="bg-cyan-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <Radar className="text-cyan-400 w-7 h-7" />
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Threat Detection
            </h2>

            <p className="text-slate-400 leading-8">
              AI analyzes suspicious indicators and detects phishing,
              malicious domains, attack signatures, and abnormal activities.
            </p>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-3xl p-7 hover:border-yellow-500 hover:shadow-yellow-500/10 hover:shadow-2xl transition-all duration-300">
            <div className="bg-yellow-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <Activity className="text-yellow-400 w-7 h-7" />
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Risk Intelligence
            </h2>

            <p className="text-slate-400 leading-8">
              Generates AI-powered threat scores, severity analysis,
              attack indicators, and cybersecurity insights.
            </p>
          </div>

          <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-3xl p-7 hover:border-red-500 hover:shadow-red-500/10 hover:shadow-2xl transition-all duration-300">
            <div className="bg-red-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
              <ShieldAlert className="text-red-400 w-7 h-7" />
            </div>

            <h2 className="text-2xl font-bold mb-4">
              Security Response
            </h2>

            <p className="text-slate-400 leading-8">
              Provides mitigation strategies, incident response guidance,
              and AI-powered cybersecurity recommendations.
            </p>
          </div>

        </div>

        {/* INPUT SECTION */}

        <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-[2rem] p-8 md:p-10 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">
            <div className="bg-cyan-500/20 p-4 rounded-2xl">
              <AlertTriangle className="text-cyan-400 w-7 h-7" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Threat Intelligence Scanner
              </h2>

              <p className="text-slate-400 mt-1">
                Analyze suspicious cybersecurity inputs using AI.
              </p>
            </div>
          </div>

          <textarea
            rows="8"
            placeholder="Paste suspicious URL, IP address, phishing email, malware logs, or cybersecurity-related content..."
            className="w-full bg-[#020617] border border-slate-700 rounded-3xl p-6 text-white text-lg outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 resize-none leading-8 transition-all"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <div className="flex flex-wrap gap-4 mt-6">

            <button
              onClick={analyzeThreat}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 px-10 py-4 rounded-2xl font-bold text-lg shadow-xl"
            >
              {loading ? "Analyzing Threat..." : "Analyze Threat"}
            </button>

            <button
              onClick={() =>
                setInput("http://fake-login-paypal-security.com")
              }
              className="border border-slate-700 hover:border-cyan-500 px-8 py-4 rounded-2xl font-semibold transition-all"
            >
              Try Demo Input
            </button>

          </div>

        </div>

        {/* SCORE SECTION */}

        {score !== null && (

          <div className="mt-10 grid md:grid-cols-2 gap-6">

            {/* SCORE CARD */}

            <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-[2rem] p-8">

              <div className="flex items-center gap-3 mb-6">
                <Globe className="text-cyan-400" />

                <h2 className="text-3xl font-bold text-cyan-400">
                  Threat Score
                </h2>
              </div>

              <div className="w-full bg-slate-800 rounded-full h-7 overflow-hidden">
                <div
                  className={`h-7 rounded-full transition-all duration-700 ${
                    score < 40
                      ? "bg-green-500"
                      : score < 70
                      ? "bg-yellow-500"
                      : score < 90
                      ? "bg-orange-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-7xl font-extrabold">
                  {score}
                </span>

                <span className="text-3xl text-slate-400 mb-2">
                  /100
                </span>
              </div>

            </div>

            {/* SEVERITY */}

            <div className="bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-[2rem] p-8">

              <div className="flex items-center gap-3 mb-6">
                <Lock className="text-cyan-400" />

                <h2 className="text-3xl font-bold text-cyan-400">
                  Severity Level
                </h2>
              </div>

              <div
                className={`inline-flex items-center px-8 py-4 rounded-2xl font-extrabold text-2xl tracking-wide ${
                  severity === "LOW"
                    ? "bg-green-500/20 text-green-400"
                    : severity === "MEDIUM"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : severity === "HIGH"
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {severity}
              </div>

              <p className="text-slate-400 mt-6 leading-8">
                AI has evaluated the cybersecurity threat level based on
                attack indicators, suspicious behavior, phishing patterns,
                and malicious activity detection.
              </p>

            </div>

          </div>

        )}

        {/* REPORT SECTION */}

        {analysis && (

          <div className="mt-10 bg-slate-900/80 backdrop-blur-lg border border-slate-800 rounded-[2rem] p-8 shadow-2xl">

            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">

              <div>
                <h2 className="text-4xl font-extrabold text-cyan-400">
                  AI Threat Report
                </h2>

                <p className="text-slate-400 mt-2">
                  Generated by AI-powered threat intelligence engine.
                </p>
              </div>

              <span
                className={`px-6 py-3 rounded-2xl font-extrabold text-lg tracking-wide ${
                  severity === "LOW"
                    ? "bg-green-500/20 text-green-400"
                    : severity === "MEDIUM"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : severity === "HIGH"
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {severity} RISK
              </span>

            </div>

            <pre className="whitespace-pre-wrap text-slate-300 leading-9 text-sm md:text-base overflow-auto bg-[#020617] border border-slate-800 rounded-3xl p-6">
              {analysis}
            </pre>

          </div>

        )}

      </div>
    </div>
  );
}

export default App;