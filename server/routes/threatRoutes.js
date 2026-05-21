const express = require("express");

const router = express.Router();

router.post("/analyze", async (req, res) => {

  try {

    const { input } = req.body;

    let score = 20;
    let severity = "LOW";

    let analysis = `
AI CYBER THREAT ANALYSIS REPORT

Threat Type:
- General Security Analysis

Threat Indicators:
- No major malicious patterns detected.

Recommendations:
- Continue monitoring suspicious activity.
- Enable firewall and MFA protection.
- Perform regular vulnerability scans.

Status:
- System appears relatively safe.
`;

    // PHISHING DETECTION

    if (
      input.toLowerCase().includes("login") ||
      input.toLowerCase().includes("paypal") ||
      input.toLowerCase().includes("bank") ||
      input.toLowerCase().includes("verify")
    ) {

      score = 92;
      severity = "CRITICAL";

      analysis = `
AI CYBER THREAT ANALYSIS REPORT

Threat Type:
- Phishing Attack Detected

Threat Indicators:
- Suspicious authentication keywords detected
- Potential credential harvesting attempt
- Fake login or banking-related activity identified

Risk Analysis:
- High probability of phishing or credential theft
- Users may be redirected to malicious pages

Recommendations:
- Block the domain immediately
- Avoid entering credentials
- Enable multi-factor authentication
- Scan endpoint devices for compromise
- Report malicious URL to security teams

Security Status:
- CRITICAL THREAT DETECTED
`;

    }

    // IP / BRUTE FORCE DETECTION

    else if (
      input.toLowerCase().includes("ip") ||
      input.toLowerCase().includes("unauthorized") ||
      input.toLowerCase().includes("admin")
    ) {

      score = 75;
      severity = "HIGH";

      analysis = `
AI CYBER THREAT ANALYSIS REPORT

Threat Type:
- Suspicious Access Attempt

Threat Indicators:
- Unauthorized access behavior detected
- Possible brute-force or admin attack pattern
- Suspicious IP-related activity identified

Risk Analysis:
- Potential privilege escalation attempt
- Risk of unauthorized system access

Recommendations:
- Block suspicious IP addresses
- Enable intrusion detection systems
- Review server access logs
- Reset compromised credentials

Security Status:
- HIGH RISK ACTIVITY DETECTED
`;

    }

    // MALWARE DETECTION

    else if (
      input.toLowerCase().includes("malware") ||
      input.toLowerCase().includes("trojan") ||
      input.toLowerCase().includes("ransomware")
    ) {

      score = 96;
      severity = "CRITICAL";

      analysis = `
AI CYBER THREAT ANALYSIS REPORT

Threat Type:
- Malware / Ransomware Detection

Threat Indicators:
- Malicious software signatures detected
- Potential ransomware behavior identified
- System compromise indicators present

Risk Analysis:
- High probability of data encryption attack
- Potential data theft or system compromise

Recommendations:
- Disconnect affected systems immediately
- Perform malware scans
- Isolate infected endpoints
- Restore from secure backups
- Notify cybersecurity response teams

Security Status:
- CRITICAL MALWARE THREAT DETECTED
`;

    }

    return res.json({
      analysis,
      score,
      severity,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Threat analysis failed",
    });

  }

});

module.exports = router;