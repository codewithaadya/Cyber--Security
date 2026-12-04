const QUESTIONS_DATA = {
  levels: [
    {
      id: 1,
      title: "Cybersecurity Fundamentals",
      description: "Core cybersecurity concepts, principles, and terminology",
      questions: [
        {
          id: "L1-Q1",
          type: "mcq",
          question: "What does CIA stand for in cybersecurity?",
          options: [
            "Confidentiality, Integrity, Availability",
            "Collaboration, Integrity, Authentication",
            "Confidentiality, Identity, Authentication",
            "Cybersecurity, Integrity, Authorization",
          ],
          correct: 0,
          explanation:
            "The CIA triad is the foundational model for cybersecurity: Confidentiality ensures data is accessible only to authorized users, Integrity ensures data is accurate and unaltered, and Availability ensures data and systems are accessible when needed.",
        },
        {
          id: "L1-Q2",
          type: "mcq",
          question:
            "Which of the following is the most common cyber attack method used to steal sensitive information?",
          options: ["Ransomware", "Phishing", "SQL Injection", "DDoS"],
          correct: 1,
          explanation:
            "Phishing is the most prevalent attack vector, using deceptive emails or messages to trick users into revealing sensitive information like login credentials or financial details.",
        },
        {
          id: "L1-Q3",
          type: "tf",
          question:
            "A vulnerability is a weakness in a system that can be exploited by a threat.",
          options: ["True", "False"],
          correct: 0,
          explanation:
            "A vulnerability is indeed a weakness or flaw in a system's design, implementation, or operation that could be exploited by a threat actor to compromise security.",
        },
        {
          id: "L1-Q4",
          type: "mcq",
          question:
            "What is Multi-Factor Authentication (MFA)?",
          options: [
            "Using a single password for multiple accounts",
            "Using two or more verification methods to prove identity",
            "Using biometric scans only",
            "Using encryption for authentication",
          ],
          correct: 1,
          explanation:
            "MFA requires users to provide two or more independent verification factors—such as something you know (password), something you have (phone), or something you are (biometric)—to gain access.",
        },
        {
          id: "L1-Q5",
          type: "mcq",
          question:
            "Which security principle states that users should only have the minimum level of access necessary to perform their job functions?",
          options: [
            "Segregation of Duties",
            "Principle of Least Privilege",
            "Defense in Depth",
            "Zero Trust",
          ],
          correct: 1,
          explanation:
            "The Principle of Least Privilege (PoLP) restricts user access rights to only what is strictly required for their role, minimizing potential damage from accidental or intentional misuse.",
        },
        {
          id: "L1-Q6",
          type: "mcq",
          question: "Which of the following is NOT part of the CIA Triad?",
          options: ["Confidentiality", "Integrity", "Authentication", "Availability"],
          correct: 2,
          explanation:
            "The CIA Triad consists of Confidentiality, Integrity, and Availability. Authentication is an important security concept but is not one of the three pillars of the CIA Triad.",
        },
        {
          id: "L1-Q7",
          type: "tf",
          question:
            "Social engineering attacks exploit human psychology rather than technical vulnerabilities.",
          options: ["True", "False"],
          correct: 0,
          explanation:
            "Social engineering relies on manipulating people into divulging confidential information or performing actions that compromise security, rather than exploiting technical flaws.",
        },
        {
          id: "L1-Q8",
          type: "mcq",
          question: "What is the first line of defense against most cyber attacks?",
          options: ["Firewall", "Encryption", "Strong passwords", "Antivirus software"],
          correct: 2,
          explanation:
            "Strong, unique passwords are the first and most fundamental line of defense. Without them, even the most sophisticated security systems can be bypassed through credential-based attacks.",
        },
        {
          id: "L1-Q9",
          type: "mcq",
          question:
            "Scenario: An employee receives an email from their bank asking them to click a link and enter their login credentials to verify their account. What type of attack is this?",
          options: ["DDoS", "Phishing", "SQL Injection", "Ransomware"],
          correct: 1,
          explanation:
            "This is a classic phishing attack, where the attacker impersonates a trusted entity (the bank) to trick the victim into revealing sensitive login credentials through a fraudulent link.",
        },
        {
          id: "L1-Q10",
          type: "mcq",
          question:
            "Which security principle involves splitting critical tasks among multiple people to prevent fraud and errors?",
          options: [
            "Defense in Depth",
            "Least Privilege",
            "Separation of Duties",
            "Encryption",
          ],
          correct: 2,
          explanation:
            "Separation of Duties (SoD) divides critical responsibilities among different individuals so that no single person has enough power to complete a fraudulent or unauthorized action alone.",
        },
      ],
    },
    {
      id: 2,
      title: "Network Security",
      description: "Network protocols, firewalls, and network defense mechanisms",
      questions: [
        {
          id: "L2-Q1",
          type: "mcq",
          question: "What does LAN stand for?",
          options: [
            "Local Area Network",
            "Large Area Network",
            "Limited Access Network",
            "Linear Area Network",
          ],
          correct: 0,
          explanation:
            "LAN stands for Local Area Network, which is a network that connects computers and devices within a limited geographical area such as a home, office, or building.",
        },
        {
          id: "L2-Q2",
          type: "mcq",
          question: "Which IP version uses 128-bit addresses?",
          options: ["IPv4", "IPv6", "IPX", "IPsec"],
          correct: 1,
          explanation:
            "IPv6 uses 128-bit addresses, providing approximately 3.4×10^38 unique addresses, compared to IPv4's 32-bit addresses which only allow about 4.3 billion.",
        },
        {
          id: "L2-Q3",
          type: "mcq",
          question: "Which port is commonly used for HTTPS?",
          options: ["Port 80", "Port 21", "Port 443", "Port 25"],
          correct: 2,
          explanation:
            "HTTPS uses port 443 by default to provide encrypted web communication, while HTTP uses port 80 for unencrypted traffic.",
        },
        {
          id: "L2-Q4",
          type: "tf",
          question: "TCP is a connectionless protocol.",
          options: ["True", "False"],
          correct: 1,
          explanation:
            "TCP (Transmission Control Protocol) is a connection-oriented protocol that establishes a connection via a three-way handshake before data transfer. UDP is the connectionless protocol.",
        },
        {
          id: "L2-Q5",
          type: "mcq",
          question: "What does a firewall primarily do?",
          options: [
            "Encrypts all data on a device",
            "Monitors and controls incoming and outgoing network traffic",
            "Scans for malware on a system",
            "Blocks spam emails",
          ],
          correct: 1,
          explanation:
            "A firewall acts as a barrier between trusted and untrusted networks, monitoring and filtering traffic based on predefined security rules to block unauthorized access.",
        },
        {
          id: "L2-Q6",
          type: "mcq",
          question: "What is a VPN primarily used for?",
          options: [
            "Creating encrypted connections over the internet",
            "Monitoring network traffic",
            "Blocking phishing emails",
            "Scanning for vulnerabilities",
          ],
          correct: 0,
          explanation:
            "A Virtual Private Network (VPN) creates an encrypted tunnel over a public network, allowing users to securely transmit data as if their device were directly connected to a private network.",
        },
        {
          id: "L2-Q7",
          type: "mcq",
          question: "Which protocol is faster but less reliable than TCP?",
          options: ["TCP", "HTTP", "UDP", "FTP"],
          correct: 2,
          explanation:
            "UDP (User Datagram Protocol) is faster than TCP because it does not establish a connection or guarantee delivery, making it suitable for real-time applications like video streaming and gaming.",
        },
        {
          id: "L2-Q8",
          type: "tf",
          question:
            "Port scanning is a technique used for network reconnaissance.",
          options: ["True", "False"],
          correct: 0,
          explanation:
            "Port scanning involves probing a target system to identify open ports and services, which attackers use for reconnaissance and defenders use for vulnerability assessment.",
        },
        {
          id: "L2-Q9",
          type: "mcq",
          question:
            "Scenario: A company wants to divide its network into segments to isolate sensitive data from general user traffic. What technique should they use?",
          options: ["VPN", "Network segmentation", "Encryption", "Firewall only"],
          correct: 1,
          explanation:
            "Network segmentation divides a network into separate zones or subnets to control traffic flow between them, containing potential breaches and protecting sensitive data from lateral movement.",
        },
        {
          id: "L2-Q10",
          type: "mcq",
          question:
            "What does a Next-Generation Firewall (NGFW) provide beyond traditional firewalls?",
          options: [
            "Faster connection speeds",
            "Deep packet inspection and application awareness",
            "Email filtering only",
            "Antivirus protection only",
          ],
          correct: 1,
          explanation:
            "NGFWs go beyond traditional port/protocol inspection by incorporating deep packet inspection (DPI), intrusion prevention systems (IPS), application-level inspection, and threat intelligence integration.",
        },
      ],
    },
    {
      id: 3,
      title: "Web Security",
      description: "Web application vulnerabilities, OWASP, and secure coding practices",
      questions: [
        {
          id: "L3-Q1",
          type: "mcq",
          question: "What does HTTPS provide that HTTP does not?",
          options: [
            "Faster page loading",
            "Encrypted communication",
            "Better search engine ranking",
            "File compression",
          ],
          correct: 1,
          explanation:
            "HTTPS (HTTP Secure) adds TLS/SSL encryption to HTTP, ensuring that data transmitted between the browser and server is encrypted and protected from eavesdropping and tampering.",
        },
        {
          id: "L3-Q2",
          type: "mcq",
          question: "What is SQL Injection?",
          options: [
            "A method to speed up database queries",
            "Inserting malicious SQL code into queries to manipulate databases",
            "A technique to encrypt SQL data",
            "A database backup strategy",
          ],
          correct: 1,
          explanation:
            "SQL Injection is an attack where malicious SQL statements are inserted into application input fields, allowing attackers to view, modify, or delete data in the backend database.",
        },
        {
          id: "L3-Q3",
          type: "tf",
          question: "XSS stands for Cross-Site Scripting.",
          options: ["True", "False"],
          correct: 0,
          explanation:
            "XSS stands for Cross-Site Scripting, a vulnerability that allows attackers to inject malicious client-side scripts into web pages viewed by other users.",
        },
        {
          id: "L3-Q4",
          type: "mcq",
          question: "What is the purpose of input validation in secure coding?",
          options: [
            "To speed up user input processing",
            "To verify user input meets expected format requirements",
            "To encrypt input data automatically",
            "To store input in databases",
          ],
          correct: 1,
          explanation:
            "Input validation ensures that data submitted by users conforms to expected formats, types, and ranges before processing, preventing injection attacks and other input-based vulnerabilities.",
        },
        {
          id: "L3-Q5",
          type: "mcq",
          question: "What does OWASP stand for?",
          options: [
            "Online Web Application Security Protocol",
            "Open Web Application Security Project",
            "Organized Web Application Security Program",
            "Office of Web Application Security Protection",
          ],
          correct: 1,
          explanation:
            "OWASP stands for Open Web Application Security Project, a nonprofit foundation that works to improve software security through community-driven projects, tools, and educational resources.",
        },
        {
          id: "L3-Q6",
          type: "mcq",
          question:
            "Which attack tricks users into performing unwanted actions on a web application they are authenticated to?",
          options: ["SQL Injection", "XSS", "CSRF", "DDoS"],
          correct: 2,
          explanation:
            "CSRF (Cross-Site Request Forgery) exploits a user's authenticated session to make them unknowingly submit forged requests, such as changing account settings or making transactions.",
        },
        {
          id: "L3-Q7",
          type: "tf",
          question:
            "Passwords should always be stored in plain text for easy retrieval.",
          options: ["True", "False"],
          correct: 1,
          explanation:
            "Passwords should never be stored in plain text. They must be securely hashed using strong algorithms with salting to protect them in case of a data breach.",
        },
        {
          id: "L3-Q8",
          type: "mcq",
          question: "What is the OWASP Top 10?",
          options: [
            "A list of the top 10 most visited websites",
            "A regularly updated list of critical web application security risks",
            "A ranking of the top 10 web browsers",
            "A list of the top 10 programming languages",
          ],
          correct: 1,
          explanation:
            "The OWASP Top 10 is a widely recognized and regularly updated report that identifies the most critical security risks to web applications, serving as a baseline for secure development.",
        },
        {
          id: "L3-Q9",
          type: "mcq",
          question:
            "Scenario: A web application doesn't properly sanitize user input, and an attacker enters malicious code that gets executed in other users' browsers. What type of attack is this?",
          options: [
            "SQL Injection",
            "CSRF",
            "Cross-Site Scripting (XSS)",
            "Brute Force",
          ],
          correct: 2,
          explanation:
            "This is a Cross-Site Scripting (XSS) attack, where unsanitized input allows an attacker to inject malicious scripts that execute in the browsers of other users, potentially stealing session tokens or personal data.",
        },
        {
          id: "L3-Q10",
          type: "mcq",
          question:
            "Which of the following is the best defense against SQL Injection attacks?",
          options: [
            "Using strong passwords",
            "Using parameterized queries",
            "Using HTTPS",
            "Disabling cookies",
          ],
          correct: 1,
          explanation:
            "Parameterized queries (or prepared statements) ensure that user input is treated as data, not executable code, effectively preventing SQL Injection by separating SQL logic from user-supplied input.",
        },
      ],
    },
    {
      id: 4,
      title: "Cryptography",
      description: "Encryption, hashing, digital signatures, and cryptographic protocols",
      questions: [
        {
          id: "L4-Q1",
          type: "mcq",
          question: "What is cryptography?",
          options: [
            "A method of data backup and recovery",
            "The science of securing information through encoding and decoding",
            "A type of network firewall",
            "A programming language for security",
          ],
          correct: 1,
          explanation:
            "Cryptography is the practice and study of techniques for securing information by converting it into an unreadable format (encryption) and converting it back (decryption) using keys.",
        },
        {
          id: "L4-Q2",
          type: "mcq",
          question: "What is ciphertext?",
          options: [
            "An encrypted message that is unreadable without the key",
            "A decoded plaintext message",
            "A type of computer virus",
            "A password storage format",
          ],
          correct: 0,
          explanation:
            "Ciphertext is the result of encrypting plaintext using a cryptographic algorithm and key. It appears as random, unreadable data until decrypted with the correct key.",
        },
        {
          id: "L4-Q3",
          type: "tf",
          question: "Hashing is a reversible process.",
          options: ["True", "False"],
          correct: 1,
          explanation:
            "Hashing is a one-way process that converts input data into a fixed-size hash value. Unlike encryption, it is designed to be irreversible—you cannot recover the original data from the hash.",
        },
        {
          id: "L4-Q4",
          type: "mcq",
          question: "What is the main advantage of symmetric encryption?",
          options: [
            "Uses two separate keys for security",
            "Speed and efficiency",
            "Easier key distribution",
            "More secure than asymmetric encryption",
          ],
          correct: 1,
          explanation:
            "Symmetric encryption uses a single shared key and is significantly faster and more computationally efficient than asymmetric encryption, making it ideal for encrypting large volumes of data.",
        },
        {
          id: "L4-Q5",
          type: "mcq",
          question: "RSA is an example of which type of encryption?",
          options: ["Symmetric", "Asymmetric", "Hashing", "Steganography"],
          correct: 1,
          explanation:
            "RSA (Rivest-Shamir-Adleman) is an asymmetric encryption algorithm that uses a pair of public and private keys, making it suitable for secure key exchange and digital signatures.",
        },
        {
          id: "L4-Q6",
          type: "mcq",
          question: "What is salting in hashing?",
          options: [
            "Removing special characters from passwords",
            "Adding random data to input before hashing",
            "Using a weaker hash algorithm",
            "Storing passwords in plain text",
          ],
          correct: 1,
          explanation:
            "Salting involves adding a unique random value to each password before hashing, ensuring that identical passwords produce different hashes and defeating rainbow table attacks.",
        },
        {
          id: "L4-Q7",
          type: "tf",
          question:
            "Digital signatures provide authentication, integrity, and non-repudiation.",
          options: ["True", "False"],
          correct: 0,
          explanation:
            "Digital signatures verify the sender's identity (authentication), confirm the data hasn't been altered (integrity), and prevent the sender from denying the transaction (non-repudiation).",
        },
        {
          id: "L4-Q8",
          type: "mcq",
          question:
            "Which of the following is the most widely used symmetric encryption algorithm today?",
          options: ["DES", "3DES", "AES", "RSA"],
          correct: 2,
          explanation:
            "AES (Advanced Encryption Standard) is the current industry standard symmetric encryption algorithm, supporting key sizes of 128, 192, and 256 bits and used worldwide by governments and organizations.",
        },
        {
          id: "L4-Q9",
          type: "mcq",
          question:
            "Scenario: You need to securely share a large file with a colleague over the internet. What cryptographic approach is most appropriate?",
          options: [
            "Use asymmetric encryption only",
            "Use symmetric encryption for the file and asymmetric encryption to share the key",
            "Use hashing alone",
            "Use no encryption for speed",
          ],
          correct: 1,
          explanation:
            "The best practice is to use a hybrid approach: encrypt the large file with a fast symmetric algorithm, then encrypt the symmetric key with asymmetric encryption to securely share it with the recipient.",
        },
        {
          id: "L4-Q10",
          type: "mcq",
          question:
            "What is the role of a Certificate Authority (CA) in cryptography?",
          options: [
            "Encrypting messages for传输",
            "Issuing digital certificates to verify the identity of parties",
            "Storing private keys for users",
            "Generating hash values for passwords",
          ],
          correct: 1,
          explanation:
            "A Certificate Authority (CA) is a trusted entity that issues digital certificates used to verify the ownership of public keys, enabling secure communication through trust verification in PKI systems.",
        },
      ],
    },
    {
      id: 5,
      title: "System & Cloud Security",
      description: "OS hardening, cloud security models, and access control",
      questions: [
        {
          id: "L5-Q1",
          type: "mcq",
          question: "What is OS hardening?",
          options: [
            "Making the operating system run faster",
            "Securing an OS by reducing its attack surface",
            "Installing additional software on the OS",
            "Updating hardware components",
          ],
          correct: 1,
          explanation:
            "OS hardening is the process of securing an operating system by minimizing its attack surface through configuration changes, removing unnecessary services, applying patches, and enforcing security policies.",
        },
        {
          id: "L5-Q2",
          type: "tf",
          question:
            "In the cloud shared responsibility model, security is entirely the cloud provider's responsibility.",
          options: ["True", "False"],
          correct: 1,
          explanation:
            "In the cloud shared responsibility model, security is divided: the provider is responsible for security OF the cloud (infrastructure), while the customer is responsible for security IN the cloud (data, configurations, access control).",
        },
        {
          id: "L5-Q3",
          type: "mcq",
          question: "What does RBAC stand for?",
          options: [
            "Remote Backup and Control",
            "Role-Based Access Control",
            "Random Password Authentication System",
            "Runtime Base Access Configuration",
          ],
          correct: 1,
          explanation:
            "RBAC stands for Role-Based Access Control, a method of restricting system access based on the roles assigned to individual users within an organization.",
        },
        {
          id: "L5-Q4",
          type: "mcq",
          question: "What is full disk encryption?",
          options: [
            "Encrypting only personal documents",
            "Encrypting the entire hard drive to protect data if device is stolen",
            "Compressing the hard drive for more space",
            "Formatting the disk to remove malware",
          ],
          correct: 1,
          explanation:
            "Full disk encryption encrypts every bit of data on a hard drive, ensuring that if the device is lost or stolen, the data remains inaccessible without the correct decryption key.",
        },
        {
          id: "L5-Q5",
          type: "mcq",
          question:
            "Which of the following is the leading cause of cloud security breaches?",
          options: [
            "Cloud provider outages",
            "Cloud misconfigurations",
            "Physical theft of servers",
            "Network latency issues",
          ],
          correct: 1,
          explanation:
            "Cloud misconfigurations—such as publicly exposed storage buckets, overly permissive IAM roles, and unsecured APIs—are the leading cause of cloud security breaches, not attacks on the provider infrastructure.",
        },
        {
          id: "L5-Q6",
          type: "mcq",
          question:
            "Which access control model assigns permissions based on user roles within an organization?",
          options: ["DAC", "MAC", "RBAC", "ABAC"],
          correct: 2,
          explanation:
            "RBAC (Role-Based Access Control) assigns permissions based on predefined roles rather than individual users, simplifying administration and enforcing the principle of least privilege.",
        },
        {
          id: "L5-Q7",
          type: "tf",
          question:
            "Regular security audits are unnecessary for well-configured systems.",
          options: ["True", "False"],
          correct: 1,
          explanation:
            "Even well-configured systems require regular security audits to verify compliance, detect drift from baseline configurations, identify new vulnerabilities, and ensure security controls remain effective over time.",
        },
        {
          id: "L5-Q8",
          type: "mcq",
          question: "What are CIS Controls?",
          options: [
            "A type of malware",
            "A prioritized set of security actions",
            "Network hardware devices",
            "A software development methodology",
          ],
          correct: 1,
          explanation:
            "CIS Controls (Center for Internet Security Controls) are a prioritized set of cybersecurity best practices and actionable guidelines designed to help organizations defend against the most common attacks.",
        },
        {
          id: "L5-Q9",
          type: "mcq",
          question:
            "Scenario: A company migrates its infrastructure to the cloud but doesn't review IAM permissions. What risk does this pose?",
          options: [
            "Increased network latency",
            "Unauthorized access to cloud resources",
            "Data loss from hardware failure",
            "Network congestion",
          ],
          correct: 1,
          explanation:
            "Without reviewing Identity and Access Management (IAM) permissions, overly permissive roles or unnecessary privileges may persist, giving unauthorized users or services access to sensitive cloud resources.",
        },
        {
          id: "L5-Q10",
          type: "mcq",
          question: "What is a configuration baseline?",
          options: [
            "The minimum acceptable network speed",
            "A documented set of minimum security configurations for systems",
            "The first version of software ever deployed",
            "A backup strategy for critical data",
          ],
          correct: 1,
          explanation:
            "A configuration baseline is a documented and approved set of security configurations that defines the minimum acceptable security settings for systems, serving as a reference for compliance and hardening.",
        },
      ],
    },
  ],
};
