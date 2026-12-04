const LEVELS_DATA = [
  {
    id: 1,
    title: "Cybersecurity Fundamentals",
    description: "Learn the core concepts and principles of cybersecurity.",
    icon: "🛡️",
    topics: [
      {
        id: "l1-t1",
        title: "Introduction to Cybersecurity",
        content: {
          intro: "Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These attacks are usually aimed at accessing, changing, or destroying sensitive information.",
          explanation: "In today's digital world, cybersecurity plays a critical role in protecting individuals, businesses, and governments from cyber threats. As technology evolves, so do the methods used by attackers. Understanding cybersecurity helps you protect your data and digital identity.",
          keyConcepts: [
            { term: "Cybersecurity", definition: "The protection of computer systems and networks from unauthorized access or damage." },
            { term: "Cyber Attack", definition: "An attempt to gain unauthorized access to a computer system or network." },
            { term: "Digital Security", definition: "The practice of protecting digital information from unauthorized access or theft." },
            { term: "InfoSec", definition: "Information Security — the practice of protecting information from unauthorized access." }
          ],
          importantPoints: [
            "Cybersecurity is everyone's responsibility, not just IT professionals.",
            "The cost of cybercrime is expected to reach $10.5 trillion annually by 2025.",
            "Phishing is the most common type of cyber attack.",
            "Strong passwords are the first line of defense against attacks."
          ],
          summary: "Cybersecurity is the practice of protecting digital systems and data from threats. Understanding the basics is essential for anyone using technology."
        }
      },
      {
        id: "l1-t2",
        title: "CIA Triad",
        content: {
          intro: "The CIA Triad is a fundamental model in cybersecurity that guides information security policies and practices.",
          explanation: "The CIA Triad stands for Confidentiality, Integrity, and Availability. These three principles form the foundation of all security measures in cybersecurity. Every security control, policy, or procedure is designed to protect one or more of these three principles.",
          keyConcepts: [
            { term: "Confidentiality", definition: "Ensuring that information is accessible only to authorized individuals." },
            { term: "Integrity", definition: "Ensuring that data is accurate, complete, and has not been tampered with." },
            { term: "Availability", definition: "Ensuring that information and systems are accessible when needed." },
            { term: "Non-Repudiation", definition: "Ensuring that a party cannot deny the authenticity of their signature or action." }
          ],
          importantPoints: [
            "Confidentiality is maintained through encryption, access controls, and authentication.",
            "Integrity is maintained through hashing, checksums, and version control.",
            "Availability is maintained through redundancy, backups, and disaster recovery.",
            "All three principles must be balanced — too much security in one area can weaken another."
          ],
          summary: "The CIA Triad (Confidentiality, Integrity, Availability) is the cornerstone of cybersecurity. Every security measure aims to protect at least one of these principles."
        }
      },
      {
        id: "l1-t3",
        title: "Threats and Vulnerabilities",
        content: {
          intro: "Understanding threats and vulnerabilities is essential for building effective security defenses.",
          explanation: "A threat is any potential danger that can exploit a vulnerability and cause harm to a system. A vulnerability is a weakness in a system that can be exploited by a threat. Risk is the likelihood that a threat will exploit a vulnerability and cause damage.",
          keyConcepts: [
            { term: "Threat", definition: "Any potential event that could negatively impact an organization's assets." },
            { term: "Vulnerability", definition: "A weakness in a system that can be exploited by a threat actor." },
            { term: "Exploit", definition: "A method or tool that takes advantage of a vulnerability." },
            { term: "Attack Vector", definition: "The path or method used by an attacker to gain access to a target." }
          ],
          importantPoints: [
            "Common threats include malware, phishing, ransomware, and social engineering.",
            "Vulnerabilities can exist in software, hardware, or human behavior.",
            "Regular patching and updates help reduce vulnerabilities.",
            "Social engineering exploits human psychology rather than technical vulnerabilities."
          ],
          summary: "Threats are potential dangers, vulnerabilities are weaknesses, and exploits are methods used to take advantage of those weaknesses. Understanding these concepts helps in building better defenses."
        }
      },
      {
        id: "l1-t4",
        title: "Authentication",
        content: {
          intro: "Authentication is the process of verifying who someone is — it is the first step in securing access to systems.",
          explanation: "Authentication ensures that users are who they claim to be. It is one of the most critical aspects of security. Without proper authentication, anyone could access sensitive data and systems. Authentication methods have evolved from simple passwords to multi-factor and biometric systems.",
          keyConcepts: [
            { term: "Authentication", definition: "The process of verifying the identity of a user or device." },
            { term: "Multi-Factor Authentication (MFA)", definition: "Using two or more verification methods to prove identity." },
            { term: "Biometric Authentication", definition: "Using physical characteristics like fingerprints or facial recognition for verification." },
            { term: "Single Sign-On (SSO)", definition: "One set of login credentials to access multiple applications." }
          ],
          importantPoints: [
            "Passwords alone are no longer sufficient for secure authentication.",
            "MFA significantly reduces the risk of unauthorized access.",
            "Biometric data, once compromised, cannot be changed like a password.",
            "SSO improves user experience but creates a single point of failure."
          ],
          summary: "Authentication verifies user identity. Modern systems use multi-factor and biometric methods to strengthen security beyond simple passwords."
        }
      },
      {
        id: "l1-t5",
        title: "Basic Security Principles",
        content: {
          intro: "Security principles guide the design and implementation of security controls in any system.",
          explanation: "Beyond the CIA Triad, several other principles help guide cybersecurity practices. These include least privilege, defense in depth, separation of duties, and the principle of knowing your enemy. Together, these principles form a comprehensive approach to security.",
          keyConcepts: [
            { term: "Least Privilege", definition: "Giving users only the minimum access they need to perform their job." },
            { term: "Defense in Depth", definition: "Using multiple layers of security controls to protect assets." },
            { term: "Separation of Duties", definition: "Splitting critical tasks among multiple people to prevent fraud." },
            { term: "Need to Know", definition: "Restricting access to information to only those who need it." }
          ],
          importantPoints: [
            "Least privilege limits damage from accidents or attacks.",
            "Defense in depth ensures that if one layer fails, others still provide protection.",
            "Regular security audits help identify gaps in security controls.",
            "Security awareness training is essential for all employees."
          ],
          summary: "Key security principles include least privilege, defense in depth, and separation of duties. These principles guide the implementation of effective security measures."
        }
      }
    ]
  },
  {
    id: 2,
    title: "Network Security",
    description: "Understand how to protect networks from threats and attacks.",
    icon: "🌐",
    topics: [
      {
        id: "l2-t1",
        title: "Introduction to Networks",
        content: {
          intro: "Networks are the backbone of modern communication. Understanding how they work is essential for protecting them.",
          explanation: "A computer network is a collection of interconnected devices that share resources and communicate with each other. Networks can be local (LAN), wide (WAN), or span the entire internet. Securing these networks is critical to protecting data in transit.",
          keyConcepts: [
            { term: "LAN", definition: "Local Area Network — a network within a limited area like a building." },
            { term: "WAN", definition: "Wide Area Network — a network that spans a large geographic area." },
            { term: "Router", definition: "A device that forwards data packets between networks." },
            { term: "Switch", definition: "A device that connects devices within a single network." }
          ],
          importantPoints: [
            "Understanding network topology is the first step in securing it.",
            "Unsecured networks are prime targets for attackers.",
            "Network segmentation limits the spread of attacks.",
            "Wireless networks require additional security measures compared to wired ones."
          ],
          summary: "Networks connect devices and enable communication. Understanding network types and components is fundamental to implementing effective network security."
        }
      },
      {
        id: "l2-t2",
        title: "IP Addresses",
        content: {
          intro: "IP addresses are unique identifiers assigned to devices on a network.",
          explanation: "An Internet Protocol (IP) address is a numerical label assigned to each device on a network. It serves two main functions: host or network interface identification and location addressing. Understanding IP addressing is crucial for network security and traffic management.",
          keyConcepts: [
            { term: "IPv4", definition: "The fourth version of IP, using 32-bit addresses (e.g., 192.168.1.1)." },
            { term: "IPv6", definition: "The sixth version of IP, using 128-bit addresses to provide more addresses." },
            { term: "Public IP", definition: "An IP address assigned by an ISP that is accessible over the internet." },
            { term: "Private IP", definition: "An IP address used within a local network, not routable on the internet." }
          ],
          importantPoints: [
            "Public IP addresses can be traced to approximate physical locations.",
            "NAT (Network Address Translation) allows multiple devices to share one public IP.",
            "IP spoofing is an attack technique that forges the source IP address.",
            "VPNs can mask your real IP address for privacy and security."
          ],
          summary: "IP addresses identify devices on networks. Understanding IPv4, IPv6, public vs. private IPs, and IP-based attacks is essential for network security."
        }
      },
      {
        id: "l2-t3",
        title: "Ports and Protocols",
        content: {
          intro: "Ports and protocols define how data is transmitted and received across networks.",
          explanation: "Network ports are virtual endpoints for communication. Protocols are standardized rules that govern how data is transmitted. Together, ports and protocols enable different applications and services to communicate over a network.",
          keyConcepts: [
            { term: "TCP", definition: "Transmission Control Protocol — a reliable, connection-oriented protocol." },
            { term: "UDP", definition: "User Datagram Protocol — a faster but less reliable connectionless protocol." },
            { term: "Port", definition: "A virtual endpoint identified by a number (0-65535) for network communication." },
            { term: "Well-Known Ports", definition: "Ports 0-1023 assigned to common services (e.g., HTTP: 80, HTTPS: 443)." }
          ],
          importantPoints: [
            "HTTP uses port 80, HTTPS uses port 443, and SSH uses port 22.",
            "Unnecessary open ports increase the attack surface.",
            "Port scanning is a common reconnaissance technique used by attackers.",
            "Firewalls control traffic based on port numbers and protocols."
          ],
          summary: "Ports and protocols govern network communication. Understanding common ports, TCP vs UDP, and how attackers scan ports is key to network defense."
        }
      },
      {
        id: "l2-t4",
        title: "Firewalls",
        content: {
          intro: "Firewalls are a critical line of defense in network security.",
          explanation: "A firewall is a network security device that monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on a defined set of security rules. Firewalls can be hardware-based, software-based, or cloud-based.",
          keyConcepts: [
            { term: "Packet Filtering", definition: "Examining packets against rules and allowing or blocking them." },
            { term: "Stateful Inspection", definition: "Tracking active connections and making decisions based on context." },
            { term: "Proxy Firewall", definition: "Acting as an intermediary between internal and external networks." },
            { term: "Next-Generation Firewall", definition: "Advanced firewall with deep packet inspection and application awareness." }
          ],
          importantPoints: [
            "Firewalls are the first line of defense against network attacks.",
            "A poorly configured firewall can give a false sense of security.",
            "Firewalls should be regularly updated with new rules and patches.",
            "Combining firewall types provides better protection."
          ],
          summary: "Firewalls monitor and control network traffic. Various types exist, from packet filtering to next-generation firewalls, each providing different levels of protection."
        }
      },
      {
        id: "l2-t5",
        title: "VPN",
        content: {
          intro: "Virtual Private Networks (VPNs) provide secure, encrypted connections over the internet.",
          explanation: "A VPN creates a secure, encrypted tunnel between a user's device and a VPN server. This ensures that data transmitted over the internet remains private and protected from eavesdropping. VPNs are essential for remote work and public Wi-Fi usage.",
          keyConcepts: [
            { term: "VPN Tunnel", definition: "An encrypted connection between a device and a VPN server." },
            { term: "Encryption", definition: "Converting data into a coded format to prevent unauthorized access." },
            { term: "Split Tunneling", definition: "Routing some traffic through the VPN and some directly to the internet." },
            { term: "Kill Switch", definition: "A feature that cuts internet access if the VPN connection drops." }
          ],
          importantPoints: [
            "VPNs protect data from interception on public Wi-Fi networks.",
            "VPNs can hide your real IP address and location.",
            "Not all VPNs are created equal — free VPNs may log your data.",
            "VPNs are essential for secure remote access to corporate networks."
          ],
          summary: "VPNs create encrypted tunnels to protect data in transit. They are essential for privacy and security, especially on public networks and for remote access."
        }
      },
      {
        id: "l2-t6",
        title: "Network Security Basics",
        content: {
          intro: "Network security encompasses the policies, practices, and technologies used to protect network integrity.",
          explanation: "Network security involves a comprehensive approach to protecting networks and their data from unauthorized access, misuse, and attacks. It combines hardware and software technologies with best practices to create a robust defense system.",
          keyConcepts: [
            { term: "IDS", definition: "Intrusion Detection System — monitors network traffic for suspicious activity." },
            { term: "IPS", definition: "Intrusion Prevention System — detects and blocks threats in real time." },
            { term: "Network Segmentation", definition: "Dividing a network into smaller segments to limit threat spread." },
            { term: "Zero Trust", definition: "A security model that requires verification for every user and device." }
          ],
          importantPoints: [
            "Network security requires a layered approach combining multiple controls.",
            "Regular network monitoring helps detect threats early.",
            "Network segmentation limits lateral movement of attackers.",
            "Zero Trust architecture eliminates implicit trust within the network."
          ],
          summary: "Network security uses multiple layers of defense including IDS/IPS, segmentation, and Zero Trust to protect networks from threats."
        }
      }
    ]
  },
  {
    id: 3,
    title: "Web Security",
    description: "Learn to identify and prevent common web application vulnerabilities.",
    icon: "💻",
    topics: [
      {
        id: "l3-t1",
        title: "Web Security Fundamentals",
        content: {
          intro: "Web security focuses on protecting websites and web applications from cyber threats.",
          explanation: "Web applications are one of the most common targets for cyberattacks. As businesses increasingly rely on web-based services, securing these applications has become critical. Web security involves protecting web applications from various attacks that could compromise data, user accounts, or the application itself.",
          keyConcepts: [
            { term: "HTTPS", definition: "HyperText Transfer Protocol Secure — encrypted communication over the web." },
            { term: "SSL/TLS", definition: "Secure Sockets Layer/Transport Layer Security — protocols for secure data transmission." },
            { term: "CORS", definition: "Cross-Origin Resource Sharing — a mechanism that allows restricted resources to be requested from another domain." },
            { term: "CSP", definition: "Content Security Policy — a security layer that detects and mitigates certain types of attacks." }
          ],
          importantPoints: [
            "Always use HTTPS to encrypt data in transit.",
            "Input validation prevents many types of web attacks.",
            "Regular security testing helps identify vulnerabilities early.",
            "Web application firewalls provide an additional layer of protection."
          ],
          summary: "Web security protects web applications from attacks through encryption, input validation, and security policies. HTTPS and proper authentication are fundamental."
        }
      },
      {
        id: "l3-t2",
        title: "Authentication Security",
        content: {
          intro: "Secure authentication is critical for protecting web applications from unauthorized access.",
          explanation: "Web application authentication is one of the most targeted components. Attackers use techniques like credential stuffing, brute force, and session hijacking to bypass authentication. Implementing strong authentication mechanisms is essential for web security.",
          keyConcepts: [
            { term: "Session Management", definition: "Managing user sessions securely to prevent hijacking." },
            { term: "Token-Based Auth", definition: "Using tokens (like JWT) for stateless authentication." },
            { term: "OAuth", definition: "An open standard for token-based authentication and authorization." },
            { term: "Rate Limiting", definition: "Restricting the number of requests to prevent brute force attacks." }
          ],
          importantPoints: [
            "Never store passwords in plain text — always hash them.",
            "Implement account lockout after multiple failed login attempts.",
            "Use secure, HTTP-only cookies for session management.",
            "Multi-factor authentication significantly improves security."
          ],
          summary: "Secure authentication protects web applications through proper session management, token-based auth, and protections against brute force attacks."
        }
      },
      {
        id: "l3-t3",
        title: "Common Web Vulnerabilities",
        content: {
          intro: "Understanding common web vulnerabilities helps developers build more secure applications.",
          explanation: "The OWASP Top 10 lists the most critical web application security risks. These vulnerabilities are widely exploited by attackers and can lead to data breaches, financial loss, and reputational damage. Every web developer should understand these risks.",
          keyConcepts: [
            { term: "SQL Injection", definition: "Inserting malicious SQL code into queries to manipulate databases." },
            { term: "XSS", definition: "Cross-Site Scripting — injecting malicious scripts into web pages." },
            { term: "CSRF", definition: "Cross-Site Request Forgery — tricking users into performing unwanted actions." },
            { term: "Directory Traversal", definition: "Accessing files and directories outside the intended folder." }
          ],
          importantPoints: [
            "SQL injection remains one of the most dangerous web vulnerabilities.",
            "XSS attacks can steal user sessions and personal data.",
            "Input sanitization and parameterized queries prevent many attacks.",
            "Regular security audits and penetration testing are essential."
          ],
          summary: "Common web vulnerabilities include SQL injection, XSS, and CSRF. Understanding and preventing these is essential for secure web development."
        }
      },
      {
        id: "l3-t4",
        title: "Secure Coding Basics",
        content: {
          intro: "Secure coding practices help prevent vulnerabilities from being introduced during development.",
          explanation: "Secure coding is the practice of writing code that is resistant to security vulnerabilities. It involves following established guidelines and best practices to minimize the introduction of security flaws. Prevention is always better than remediation.",
          keyConcepts: [
            { term: "Input Validation", definition: "Verifying that all user input meets expected format and length requirements." },
            { term: "Output Encoding", definition: "Encoding data before displaying it to prevent injection attacks." },
            { term: "Error Handling", definition: "Properly handling errors without exposing sensitive information." },
            { term: "Secure Defaults", definition: "Configuring systems with the most secure settings by default." }
          ],
          importantPoints: [
            "Never trust user input — always validate and sanitize.",
            "Use parameterized queries to prevent SQL injection.",
            "Implement proper error handling to avoid information leakage.",
            "Keep dependencies updated to patch known vulnerabilities."
          ],
          summary: "Secure coding prevents vulnerabilities through input validation, output encoding, proper error handling, and secure defaults."
        }
      },
      {
        id: "l3-t5",
        title: "OWASP Concepts",
        content: {
          intro: "OWASP (Open Web Application Security Project) provides resources for building secure web applications.",
          explanation: "OWASP is a nonprofit foundation that works to improve the security of software. It provides free tools, documentation, and standards that are used worldwide. The OWASP Top 10 is the most widely recognized standard for web application security.",
          keyConcepts: [
            { term: "OWASP Top 10", definition: "A regularly updated list of the most critical web application security risks." },
            { term: "OWASP ASVS", definition: "Application Security Verification Standard — a framework for testing web application security." },
            { term: "OWASP ZAP", definition: "Zed Attack Proxy — a free security tool for finding vulnerabilities in web apps." },
            { term: "OWASP SAMM", definition: "Software Assurance Maturity Model — a framework for measuring security practices." }
          ],
          importantPoints: [
            "The OWASP Top 10 should be the starting point for web security.",
            "OWASP provides free tools for security testing and assessment.",
            "Regular review of OWASP guidelines helps stay updated on threats.",
            "OWASP resources are community-driven and continuously improved."
          ],
          summary: "OWASP provides essential resources for web application security. The OWASP Top 10 is the foundation for understanding and addressing critical security risks."
        }
      }
    ]
  },
  {
    id: 4,
    title: "Cryptography",
    description: "Explore encryption, hashing, and cryptographic principles.",
    icon: "🔐",
    topics: [
      {
        id: "l4-t1",
        title: "Introduction to Cryptography",
        content: {
          intro: "Cryptography is the practice of securing communication from unauthorized access through encryption.",
          explanation: "Cryptography has been used for thousands of years to protect sensitive information. In the digital age, it is fundamental to protecting data, communications, and identities online. From banking transactions to messaging apps, cryptography keeps our digital world secure.",
          keyConcepts: [
            { term: "Cryptography", definition: "The science of securing information through encoding and decoding." },
            { term: "Plaintext", definition: "The original readable message before encryption." },
            { term: "Ciphertext", definition: "The encrypted message that is unreadable without the key." },
            { term: "Key", definition: "A value used by an algorithm to encrypt or decrypt data." }
          ],
          importantPoints: [
            "Cryptography is the foundation of digital security.",
            "Modern encryption relies on mathematical complexity.",
            "The strength of encryption depends on the algorithm and key length.",
            "Quantum computing poses future challenges to current cryptographic methods."
          ],
          summary: "Cryptography secures information through encoding and decoding. It is fundamental to modern digital security, protecting data, communications, and identities."
        }
      },
      {
        id: "l4-t2",
        title: "Encryption",
        content: {
          intro: "Encryption transforms readable data into an unreadable format to protect it from unauthorized access.",
          explanation: "Encryption is the process of converting plaintext into ciphertext using an algorithm and a key. Only someone with the correct key can decrypt the ciphertext back to plaintext. Encryption is used everywhere from HTTPS websites to encrypted messaging apps.",
          keyConcepts: [
            { term: "Encryption", definition: "The process of converting data into a coded format for secure transmission." },
            { term: "Decryption", definition: "The process of converting encrypted data back to its original form." },
            { term: "Key Length", definition: "The size of the encryption key, measured in bits — longer keys are harder to crack." },
            { term: "End-to-End Encryption", definition: "Data is encrypted on the sender's device and decrypted only on the recipient's device." }
          ],
          importantPoints: [
            "AES-256 is one of the strongest encryption standards available.",
            "End-to-end encryption ensures only the sender and receiver can read the data.",
            "Encryption at rest protects stored data from unauthorized access.",
            "Proper key management is essential for effective encryption."
          ],
          summary: "Encryption protects data by converting it to an unreadable format. Strong encryption standards and proper key management are essential for data security."
        }
      },
      {
        id: "l4-t3",
        title: "Hashing",
        content: {
          intro: "Hashing converts data into a fixed-size string for integrity verification and password storage.",
          explanation: "Hashing is a one-way function that converts input data into a fixed-length string. Unlike encryption, hashing is irreversible — you cannot derive the original data from the hash. Hashing is used for password storage, data integrity verification, and digital signatures.",
          keyConcepts: [
            { term: "Hash Function", definition: "A mathematical function that converts input data to a fixed-size output." },
            { term: "Hash Value", definition: "The output string generated by a hash function." },
            { term: "Salting", definition: "Adding random data to input before hashing to prevent rainbow table attacks." },
            { term: "Rainbow Table", definition: "A precomputed table of hash values used to crack password hashes." }
          ],
          importantPoints: [
            "Hashing is one-way — data cannot be decrypted back to its original form.",
            "SHA-256 and bcrypt are commonly used hash algorithms.",
            "Never store passwords in plain text — always hash them.",
            "Adding salt to hashes prevents precomputed attack methods."
          ],
          summary: "Hashing creates fixed-length outputs from data for integrity verification and password storage. It is irreversible, making it ideal for secure password storage."
        }
      },
      {
        id: "l4-t4",
        title: "Symmetric Encryption",
        content: {
          intro: "Symmetric encryption uses a single shared key for both encryption and decryption.",
          explanation: "In symmetric encryption, the same key is used to encrypt and decrypt data. This makes it fast and efficient, but the challenge lies in securely sharing the key between parties. Common symmetric algorithms include AES, DES, and 3DES.",
          keyConcepts: [
            { term: "AES", definition: "Advanced Encryption Standard — a widely used symmetric encryption algorithm." },
            { term: "DES", definition: "Data Encryption Standard — an older symmetric algorithm, now considered insecure." },
            { term: "Block Cipher", definition: "Encrypts data in fixed-size blocks (e.g., 128 bits)." },
            { term: "Stream Cipher", definition: "Encrypts data one byte or bit at a time for continuous streams." }
          ],
          importantPoints: [
            "AES is the most widely used symmetric encryption algorithm.",
            "Symmetric encryption is faster than asymmetric encryption.",
            "Key distribution is the main challenge of symmetric encryption.",
            "DES is outdated and should not be used for modern applications."
          ],
          summary: "Symmetric encryption uses one shared key for both encryption and decryption. AES is the standard, offering speed and strong security."
        }
      },
      {
        id: "l4-t5",
        title: "Asymmetric Encryption",
        content: {
          intro: "Asymmetric encryption uses a pair of keys — public and private — for secure communication.",
          explanation: "Asymmetric encryption, also known as public-key cryptography, uses two mathematically related keys. The public key encrypts data, and only the corresponding private key can decrypt it. This solves the key distribution problem of symmetric encryption.",
          keyConcepts: [
            { term: "Public Key", definition: "A key that can be shared openly and is used to encrypt data." },
            { term: "Private Key", definition: "A secret key used to decrypt data encrypted with the public key." },
            { term: "RSA", definition: "Rivest-Shamir-Adleman — a widely used asymmetric encryption algorithm." },
            { term: "Key Exchange", definition: "The process of securely sharing cryptographic keys between parties." }
          ],
          importantPoints: [
            "RSA is one of the most widely used asymmetric encryption algorithms.",
            "Asymmetric encryption is slower than symmetric encryption.",
            "TLS/SSL uses a combination of asymmetric and symmetric encryption.",
            "The security of asymmetric encryption relies on the difficulty of factoring large numbers."
          ],
          summary: "Asymmetric encryption uses public and private key pairs. It solves key distribution challenges and is fundamental to TLS/SSL and secure communications."
        }
      },
      {
        id: "l4-t6",
        title: "Digital Signatures",
        content: {
          intro: "Digital signatures provide authentication, integrity, and non-repudiation for digital messages.",
          explanation: "A digital signature is a cryptographic mechanism that verifies the authenticity and integrity of a message. It works by encrypting a hash of the message with the sender's private key. The recipient can verify the signature using the sender's public key.",
          keyConcepts: [
            { term: "Digital Signature", definition: "A cryptographic mechanism to verify message authenticity and integrity." },
            { term: "Non-Repudiation", definition: "The sender cannot deny having sent the signed message." },
            { term: "Certificate Authority", definition: "A trusted entity that issues digital certificates." },
            { term: "PKI", definition: "Public Key Infrastructure — a framework for managing digital certificates and keys." }
          ],
          importantPoints: [
            "Digital signatures provide three guarantees: authenticity, integrity, and non-repudiation.",
            "They are used in email security, software signing, and legal documents.",
            "Certificate Authorities ensure the trustworthiness of public keys.",
            "Digital signatures are legally binding in many countries."
          ],
          summary: "Digital signatures verify authenticity and integrity of messages. They use public-key cryptography and certificate authorities to ensure trust."
        }
      }
    ]
  },
  {
    id: 5,
    title: "System & Cloud Security",
    description: "Learn to secure operating systems, devices, and cloud environments.",
    icon: "☁️",
    topics: [
      {
        id: "l5-t1",
        title: "Operating System Security",
        content: {
          intro: "Operating system security involves protecting the OS from threats and vulnerabilities.",
          explanation: "The operating system is the foundation of a computer's security. It manages hardware, software, and provides security services. Securing the OS involves patching, access controls, configuration hardening, and monitoring.",
          keyConcepts: [
            { term: "OS Hardening", definition: "The process of securing an OS by reducing its attack surface." },
            { term: "Patch Management", definition: "Regularly updating software to fix known vulnerabilities." },
            { term: "Access Control Lists", definition: "Rules that specify which users or processes can access resources." },
            { term: "Kernel Security", definition: "Protecting the core of the operating system from compromise." }
          ],
          importantPoints: [
            "Regular OS updates are critical for security.",
            "Disabling unnecessary services reduces the attack surface.",
            "Principle of least privilege should be applied to all user accounts.",
            "Security logs should be regularly reviewed for suspicious activity."
          ],
          summary: "Operating system security requires regular updates, hardening, access controls, and monitoring to protect the core computing platform."
        }
      },
      {
        id: "l5-t2",
        title: "Device Security",
        content: {
          intro: "Device security protects hardware and the data stored on it from physical and digital threats.",
          explanation: "As mobile devices and laptops become primary work tools, device security has grown in importance. Device security includes protecting against both physical theft and digital compromise through encryption, remote wipe capabilities, and endpoint protection.",
          keyConcepts: [
            { term: "Full Disk Encryption", definition: "Encrypting the entire hard drive to protect data if a device is stolen." },
            { term: "Remote Wipe", definition: "The ability to erase all data on a lost or stolen device remotely." },
            { term: "Endpoint Protection", definition: "Security solutions deployed on individual devices to protect against threats." },
            { term: "BYOD", definition: "Bring Your Own Device — a policy allowing personal devices for work." }
          ],
          importantPoints: [
            "Full disk encryption should be enabled on all devices.",
            "Remote wipe capabilities are essential for mobile device security.",
            "BYOD policies need clear security requirements and guidelines.",
            "Physical security is just as important as digital security."
          ],
          summary: "Device security combines encryption, remote management, and endpoint protection to safeguard hardware and data from both physical and digital threats."
        }
      },
      {
        id: "l5-t3",
        title: "Cloud Security",
        content: {
          intro: "Cloud security encompasses the policies and technologies that protect cloud-based systems and data.",
          explanation: "As organizations migrate to the cloud, securing cloud environments has become a top priority. Cloud security is a shared responsibility between the cloud provider and the customer. Understanding this model is essential for proper cloud security implementation.",
          keyConcepts: [
            { term: "Shared Responsibility Model", definition: "Security responsibilities divided between cloud provider and customer." },
            { term: "Cloud IAM", definition: "Identity and Access Management for controlling who can access cloud resources." },
            { term: "Data Residency", definition: "The physical location where cloud data is stored, affecting legal compliance." },
            { term: "Cloud Encryption", definition: "Encrypting data both in transit and at rest in cloud environments." }
          ],
          importantPoints: [
            "Cloud security is a shared responsibility — know your part.",
            "Data encryption in the cloud is essential for data protection.",
            "Cloud misconfigurations are the leading cause of cloud breaches.",
            "Regular audits of cloud permissions and configurations are necessary."
          ],
          summary: "Cloud security requires understanding the shared responsibility model, proper IAM, encryption, and configuration management."
        }
      },
      {
        id: "l5-t4",
        title: "Access Control",
        content: {
          intro: "Access control determines who can access what resources and what actions they can perform.",
          explanation: "Access control is a fundamental security concept that governs how users are granted or denied access to resources. Proper access control ensures that users can only access the information and functionality they need for their role.",
          keyConcepts: [
            { term: "RBAC", definition: "Role-Based Access Control — assigning permissions based on user roles." },
            { term: "ABAC", definition: "Attribute-Based Access Control — using attributes to make access decisions." },
            { term: "MAC", definition: "Mandatory Access Control — access determined by security labels." },
            { term: "DAC", definition: "Discretionary Access Control — resource owners control access permissions." }
          ],
          importantPoints: [
            "Principle of least privilege should guide all access control decisions.",
            "Regular access reviews prevent permission creep.",
            "Separation of duties prevents fraud and errors.",
            "Automated access provisioning improves efficiency and security."
          ],
          summary: "Access control determines resource access through models like RBAC and ABAC. The principle of least privilege and regular reviews are essential for security."
        }
      },
      {
        id: "l5-t5",
        title: "Security Configuration",
        content: {
          intro: "Proper security configuration ensures that systems are set up with optimal security settings.",
          explanation: "Security configuration involves setting up systems, applications, and networks with the most secure settings appropriate for the environment. Misconfigurations are one of the most common causes of security breaches.",
          keyConcepts: [
            { term: "Configuration Baseline", definition: "A documented set of minimum security configurations for systems." },
            { term: "Security Benchmark", definition: "A standard for measuring the security level of a system configuration." },
            { term: "CIS Controls", definition: "Center for Internet Security Controls — a prioritized set of security actions." },
            { term: "Compliance", definition: "Adhering to security standards, regulations, and organizational policies." }
          ],
          importantPoints: [
            "Default configurations are rarely secure — always harden systems.",
            "Use security benchmarks (like CIS) as configuration guides.",
            "Automated configuration management reduces human error.",
            "Regular compliance audits ensure ongoing security posture."
          ],
          summary: "Security configuration establishes optimal security settings using benchmarks and baselines. Regular audits and automation help maintain proper security posture."
        }
      }
    ]
  }
];
