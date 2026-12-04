const RESOURCES_DATA = {
  1: [
    { title: "NIST Cybersecurity Framework", type: "article", url: "https://www.nist.gov/cyberframework", description: "A voluntary framework for managing cybersecurity risks." },
    { title: "Cybersecurity Fundamentals (SANS)", type: "article", url: "https://www.sans.org/cyber-security-courses/", description: "Free resources for learning cybersecurity basics." },
    { title: "CIA Triad Explained", type: "video", url: "#", description: "A visual guide to understanding the CIA Triad in cybersecurity." },
    { title: "Introduction to Cybersecurity", type: "video", url: "#", description: "Beginner-friendly video covering cybersecurity basics." },
    { title: "Common Cyber Threats Guide", type: "pdf", url: "#", description: "PDF reference guide on common cyber threats and how to prevent them." },
    { title: "Cybersecurity Terminology", type: "notes", url: "#", description: "Quick reference notes on essential cybersecurity terms." }
  ],
  2: [
    { title: "Network Security Fundamentals (Cisco)", type: "article", url: "https://www.cisco.com/c/en/us/products/security/", description: "Comprehensive guide to network security from Cisco." },
    { title: "Firewall Configuration Guide", type: "article", url: "#", description: "Step-by-step guide to configuring basic firewall rules." },
    { title: "Understanding TCP/IP", type: "video", url: "#", description: "Video tutorial explaining TCP/IP networking model." },
    { title: "VPN Technology Explained", type: "video", url: "#", description: "How VPNs work and why they matter for security." },
    { title: "Network Security Protocols Reference", type: "pdf", url: "#", description: "PDF reference for common network security protocols." },
    { title: "Wireshark Network Analysis Notes", type: "notes", url: "#", description: "Notes on using Wireshark for network analysis." }
  ],
  3: [
    { title: "OWASP Top 10 (Official)", type: "article", url: "https://owasp.org/www-project-top-ten/", description: "The official OWASP Top 10 web application security risks." },
    { title: "Web Application Security Guide", type: "article", url: "#", description: "Comprehensive guide to securing web applications." },
    { title: "SQL Injection Prevention", type: "video", url: "#", description: "Video tutorial on preventing SQL injection attacks." },
    { title: "XSS Attack & Prevention", type: "video", url: "#", description: "Understanding Cross-Site Scripting and defense strategies." },
    { title: "Secure Coding Practices Checklist", type: "pdf", url: "#", description: "Checklist of secure coding best practices for developers." },
    { title: "Web Security Testing Notes", type: "notes", url: "#", description: "Notes on tools and techniques for web security testing." }
  ],
  4: [
    { title: "Introduction to Cryptography (Coursera)", type: "article", url: "https://www.coursera.org/learn/crypto", description: "Free online course on applied cryptography." },
    { title: "How Encryption Works", type: "article", url: "#", description: "A beginner-friendly article on how encryption protects data." },
    { title: "Cryptography Crash Course", type: "video", url: "#", description: "Video covering the fundamentals of modern cryptography." },
    { title: "RSA Algorithm Explained", type: "video", url: "#", description: "Visual explanation of the RSA encryption algorithm." },
    { title: "Cryptographic Algorithms Reference", type: "pdf", url: "#", description: "PDF reference for common cryptographic algorithms." },
    { title: "Hashing vs Encryption Notes", type: "notes", url: "#", description: "Quick comparison notes between hashing and encryption." }
  ],
  5: [
    { title: "Cloud Security Alliance", type: "article", url: "https://cloudsecurityalliance.org/", description: "Resources and research on cloud security best practices." },
    { title: "CIS Benchmarks", type: "article", url: "https://www.cisecurity.org/cis-benchmarks", description: "Security configuration benchmarks for various platforms." },
    { title: "Cloud Security Fundamentals", type: "video", url: "#", description: "Video tutorial on securing cloud environments." },
    { title: "Operating System Hardening Guide", type: "video", url: "#", description: "Step-by-step guide to hardening operating systems." },
    { title: "Cloud Security Shared Responsibility Model", type: "pdf", url: "#", description: "PDF explaining the shared responsibility model in cloud security." },
    { title: "Access Control Models Comparison", type: "notes", url: "#", description: "Notes comparing RBAC, ABAC, MAC, and DAC access control models." }
  ]
};

const GLOSSARY_DATA = [
  { term: "Authentication", definition: "The process of verifying the identity of a user or device attempting to access a system." },
  { term: "Authorization", definition: "The process of granting or denying access to resources based on a user's identity and permissions." },
  { term: "Encryption", definition: "The process of converting readable data into an encoded format that can only be read with the correct decryption key." },
  { term: "Hashing", definition: "A one-way function that converts input data into a fixed-size string of characters, used for integrity verification and password storage." },
  { term: "Firewall", definition: "A network security device that monitors and filters incoming and outgoing network traffic based on security rules." },
  { term: "VPN", definition: "Virtual Private Network — creates an encrypted tunnel over the internet for secure and private communication." },
  { term: "Malware", definition: "Malicious software designed to damage, disrupt, or gain unauthorized access to computer systems." },
  { term: "Phishing", definition: "A social engineering attack where attackers impersonate trusted entities to trick users into revealing sensitive information." },
  { term: "Vulnerability", definition: "A weakness in a system, application, or process that can be exploited by a threat." },
  { term: "Threat", definition: "Any potential event or action that could cause harm to an organization's systems or data." },
  { term: "Risk", definition: "The potential for loss or damage when a threat exploits a vulnerability." },
  { term: "CIA Triad", definition: "Confidentiality, Integrity, Availability — the three foundational principles of information security." },
  { term: "SQL Injection", definition: "An attack that inserts malicious SQL code into queries to manipulate or access a database." },
  { term: "XSS", definition: "Cross-Site Scripting — a vulnerability that allows attackers to inject malicious scripts into web pages." },
  { term: "CSRF", definition: "Cross-Site Request Forgery — an attack that tricks users into performing unintended actions on a web application." },
  { term: "MFA", definition: "Multi-Factor Authentication — requiring two or more verification methods to prove identity." },
  { term: "Zero Trust", definition: "A security model that requires verification for every user and device, regardless of location." },
  { term: "PKI", definition: "Public Key Infrastructure — a framework for managing digital certificates and public-key encryption." },
  { term: "SSL/TLS", definition: "Secure Sockets Layer / Transport Layer Security — protocols for establishing encrypted connections between systems." },
  { term: "RBAC", definition: "Role-Based Access Control — a method of regulating access based on user roles within an organization." },
  { term: "DDoS", definition: "Distributed Denial of Service — an attack that overwhelms a target with traffic from multiple sources." },
  { term: "Patch", definition: "A software update that fixes bugs, addresses vulnerabilities, or improves functionality." },
  { term: "Endpoint", definition: "Any device connected to a network, such as a computer, laptop, tablet, or smartphone." },
  { term: "IDS", definition: "Intrusion Detection System — a device or software that monitors network traffic for suspicious activity." },
  { term: "IPS", definition: "Intrusion Prevention System — similar to IDS but actively blocks detected threats in real time." }
];
