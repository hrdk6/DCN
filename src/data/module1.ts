import { ModuleMeta } from '../types';

export const module1: ModuleMeta = {
  id: 1,
  roman: 'Module I',
  title: 'Introduction, Network Models & Physical Layer-1',
  subtitle: 'Data communications, topologies, Internet standards, OSI & TCP/IP models, signals, impairments & performance',
  hours: '08 Hours',
  textbookChapters: 'Forouzan 5E: Ch. 1.1–1.5, 2.1–2.3, 3.1, 3.3–3.6',
  accentHex: '#0052CC',
  topics: [
    {
      id: 'm1-data-comm',
      moduleId: 1,
      title: '1.1 Data Communications & Data Flow',
      syllabusRef: 'Ch. 1.1 · Attached: U-1-ch-1.pdf (Slides 1.2–1.4)',
      summary:
        'Definition of telecommunication and data communications, the three fundamental effectiveness criteria, the five core system components, and the three modes of data flow.',
      keyDefinitions: [
        {
          term: 'Telecommunication',
          definition: 'Communication at a distance (e.g., telephony, telegraphy, television).',
        },
        {
          term: 'Data',
          definition: 'Information presented in whatever form is agreed upon by the parties creating and using the data.',
        },
        {
          term: 'Data Communications',
          definition:
            'The exchange of data between two devices via some form of transmission medium such as a wire cable or wireless link.',
        },
      ],
      blocks: [
        {
          heading: 'Fundamental Characteristics of Effective Data Communication',
          bullets: [
            '**Delivery**: The system must deliver data to the correct destination. Data must be received only by the intended device or user.',
            '**Accuracy**: The system must deliver the data accurately without alteration during transmission; altered data left uncorrected is unusable.',
            '**Timeliness**: The system must deliver data in a timely manner. Late delivery (especially for real-time audio and video) renders data useless.',
          ],
          callout: {
            kind: 'exam',
            title: 'Exam Tip (4–6 Marks)',
            text: 'When asked "Explain Data Communication and its components," always list the 3 characteristics (Delivery, Accuracy, Timeliness), draw Figure 1.1 with all 5 components including Protocol rules on both sides, and briefly define each.',
          },
        },
        {
          heading: 'Five Components of a Data Communication System (Figure 1.1)',
          orderedList: [
            '**Message**: The information (data) to be communicated — text, numbers, pictures, audio, or video.',
            '**Sender**: The device that sends the data message (computer, workstation, telephone handset, video camera).',
            '**Receiver**: The device that receives the message (computer, workstation, telephone, television).',
            '**Transmission Medium**: The physical path by which a message travels from sender to receiver (twisted-pair wire, coaxial cable, fiber-optic cable, radio waves).',
            '**Protocol**: A set of rules (`Rule 1, Rule 2, ..., Rule n`) that govern data communications. It represents an agreement between communicating devices; without a protocol, two devices may be connected but cannot communicate.',
          ],
          diagrams: [
            {
              id: 'fig-1-1-components',
              figureCode: 'Figure 1.1',
              title: 'Components of a Data Communication System',
              marksHint: 'Frequently asked (4M)',
              examChecklist: [
                'Draw Sender and Receiver boxes connected by a Medium line',
                'Show Message arrow moving from Sender to Receiver',
                'Draw Protocol boxes (Rule 1, Rule 2, ..., Rule n) above BOTH Sender and Receiver',
              ],
            },
          ],
        },
        {
          heading: 'Data Flow Modes (Figure 1.2)',
          items: [
            {
              badge: '1',
              title: 'Simplex Mode',
              meta: 'Unidirectional (One-Way)',
              summary:
                'In simplex mode, communication is strictly unidirectional—like a one-way street. Only one of the two devices on a link can transmit, while the other can only receive.',
              points: [
                'Because traffic moves in only one direction, the entire capacity of the channel is dedicated to sending data from the sender to the receiver.',
                'Common examples are a keyboard (which can only introduce input), a traditional monitor receiving output from a mainframe, and standard TV broadcasting.',
              ],
            },
            {
              badge: '2',
              title: 'Half-Duplex Mode',
              meta: 'Bidirectional (One at a Time)',
              summary:
                'In half-duplex mode, both stations can transmit and receive data, **but not at the same time**—when one device is sending, the other can only receive (at Time 1 data moves A → B, and at Time 2 data moves B → A).',
              points: [
                'It works like a one-lane road with traffic allowed in both directions, where cars going one way must wait while traffic flows the other way.',
                'Whichever device is transmitting at a given moment takes over the entire capacity of the channel. Classic examples include walkie-talkies and CB (citizens band) radios.',
              ],
            },
            {
              badge: '3',
              title: 'Full-Duplex (Duplex) Mode',
              meta: 'Bidirectional Simultaneously',
              summary:
                'In full-duplex mode, both stations can transmit and receive **at the exact same time**, just like a two-way street with traffic flowing in both directions simultaneously.',
              points: [
                'The link’s capacity is shared between the signals traveling in both directions—either by using two physically separate transmission paths (one for sending, one for receiving) or by dividing the channel capacity between both directions.',
                'Common examples are the telephone network (both people can talk and listen simultaneously) and modern switched Ethernet.',
              ],
            },
          ],
          diagrams: [
            {
              id: 'fig-1-2-dataflow',
              figureCode: 'Figure 1.2',
              title: 'Data Flow: Simplex, Half-Duplex, and Full-Duplex',
              marksHint: 'Common 4M–6M Q',
              examChecklist: [
                'Simplex: single arrow from Mainframe to Monitor',
                'Half-duplex: top arrow "Direction of data at time 1", bottom arrow "Direction of data at time 2"',
                'Full-duplex: double-headed arrow "Direction of data all the time"',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm1-networks',
      moduleId: 1,
      title: '1.2 Networks, Physical Structures, Topologies & Categories',
      syllabusRef: 'Ch. 1.2 · Attached: U-1-ch-1.pdf (Slides 1.5–1.25)',
      summary:
        'Network criteria (Performance, Reliability, Security), Point-to-Point vs Multipoint connections, Unicast/Multicast/Broadcast, devices, all 5 physical topologies with advantages/disadvantages, and LAN/MAN/WAN.',
      keyDefinitions: [
        {
          term: 'Network',
          definition:
            'A set of devices (nodes — computers, printers, etc.) connected by communication links (cable, air, optical fiber) capable of sending and/or receiving data.',
        },
        {
          term: 'Physical Topology',
          definition: 'The geometric representation of how devices (nodes) and links are connected to form a network.',
        },
      ],
      blocks: [
        {
          heading: 'Three Network Criteria',
          bullets: [
            '**Performance**: Depends on (i) Number of users, (ii) Type of transmission medium, and (iii) Efficiency of software (and hardware capabilities). Measured by transit time and response time.',
            '**Reliability**: Measured by failure rate of network components and availability/robustness. More failures mean lower reliability.',
            '**Security**: Protecting data against corruption or loss caused by transmission errors or unauthorized/malicious users.',
          ],
        },
        {
          heading: 'Physical Structures: Connection Types, Transmission Types & Network Devices',
          bullets: [
            '**Point-to-Point Connection**: Provides a dedicated link between two devices (single transmitter and single receiver). Entire link capacity is reserved for those two devices (e.g., infrared remote to TV).',
            '**Multipoint (Multidrop) Connection**: More than two specific devices share a single communication link (spatial or temporal sharing).',
            '**Types of Transmission**: **Unicast** (one sender to one specific receiver, e.g., A → B), **Multicast** (one sender to a selected subset of receivers, e.g., A → B & C), **Broadcast** (one sender to all devices in the network, e.g., A → B, C & D).',
            '**Common Network Devices**: **Hub** (Physical layer multiport repeater), **Bridge** (Data-link layer segment connector), **Switch** (Multiport bridge forwarding by MAC), **Router** (Network layer packet forwarder across networks).',
          ],
          diagrams: [
            {
              id: 'fig-1-3-connections',
              figureCode: 'Figure 1.3 & Transmission',
              title: 'Point-to-Point vs Multipoint & Unicast / Multicast / Broadcast',
              marksHint: '4M Diagram',
              examChecklist: [
                'Point-to-point: Station — Link — Station',
                'Multipoint: Mainframe sharing one Link with 3 Stations',
                'Show A→B (Unicast), A→B,C (Multicast), A→B,C,D (Broadcast)',
              ],
            },
          ],
        },
        {
          heading: 'Five Physical Topologies (Exam-Exact Points)',
          items: [
            {
              badge: '1',
              title: 'Mesh Topology',
              meta: 'n(n−1)/2 duplex links · (n−1) I/O ports',
              summary:
                'In a mesh topology, every device has its own **dedicated point-to-point link** to every other device in the network. To connect $n$ nodes fully, you need **$n(n-1)$ simplex physical links** (or **$n(n-1)/2$ full-duplex links**), and every single device must have **$(n-1)$ I/O ports**.',
              points: [
                'Because each pair of devices gets a private link, traffic congestion is eliminated, data enjoys high privacy and security, one broken link never brings down the rest of the network, and locating faults is straightforward.',
                'However, mesh networks are rarely used in general LANs because the massive amount of cabling is expensive, occupies huge physical space, and makes installation and reconfiguration very difficult.',
              ],
            },
            {
              badge: '2',
              title: 'Star Topology',
              meta: 'n links · 1 I/O port per device',
              summary:
                'In a star topology, every device connects via a dedicated point-to-point link only to a central controller called a **Hub**. Devices never send data directly to each other; instead, the hub acts as an exchange that relays every message. For $n$ devices, only $n$ cables are needed (just 1 link and 1 I/O port per device).',
              points: [
                'This makes a star topology much cheaper than a mesh, easy to install and reconfigure, simple to manage centrally, and robust against individual cable failures (if one drop cable breaks, only that single device goes offline).',
                'Its main drawback is a **single point of failure**: if the central hub fails, the entire network stops working. It also uses more cable than bus or ring topologies, and total devices are limited by hub ports.',
              ],
            },
            {
              badge: '3',
              title: 'Bus Topology',
              meta: 'Multipoint Backbone · Drop-Lines & Taps',
              summary:
                'A bus topology is a **multipoint** layout where one long backbone cable (the **bus**) connects every device in the network. Each node connects to the backbone through a short **drop-line** and a connector called a **tap**, with **terminators** at both ends to absorb signals. When a node sends data, the signal broadcasts along the cable and only the intended receiver accepts it using its physical address.',
              points: [
                'A bus network is easy to install, uses the least cabling of all major topologies, eliminates redundant wiring, and stays low-cost—making it practical for small LANs.',
                'On the downside, troubleshooting faults is hard, signal reflections at taps degrade quality, security is very low because every node hears every signal, cable length and node count are limited, and a single break in the main backbone stops all communication.',
              ],
            },
            {
              badge: '4',
              title: 'Ring Topology',
              meta: 'Unidirectional Closed Loop · Token & Repeaters',
              summary:
                'In a ring topology, each device has a dedicated point-to-point link only with its two immediate neighbors, forming a closed loop. Signals travel around the ring in **one direction** using a **token**, and each device contains a **repeater** that receives, regenerates, and forwards bits to the next station.',
              points: [
                'Adding or removing a device is simple because only two connections have to be changed; fault isolation is easier since a station raises an alarm if no signal arrives on time; and unidirectional flow helps keep congestion low.',
                'The main limitations are unidirectional traffic, slower speed (data must pass through intermediate nodes), limits on cable length and node count, and the fact that a single break or dead node disables the whole ring unless a backup dual ring is installed.',
              ],
            },
            {
              badge: '5',
              title: 'Hybrid Topology',
              meta: 'Combination of 2+ Basic Topologies',
              summary:
                'A hybrid topology combines two or more basic physical topologies inside one larger network—for instance, Figure 1.9 shows a central **Star backbone** linking three separate **Bus** networks together.',
              points: [
                'It gives organizations flexible scalability by letting each building or department use the topology that best fits its needs.',
                'The trade-off is that the overall network design becomes more complex and costs more to maintain.',
              ],
            },
          ],
          diagrams: [
            {
              id: 'fig-1-4-topologies',
              figureCode: 'Figures 1.4–1.9',
              title: 'Topology Categories (Fig 1.4) & All Five Physical Topologies (Mesh, Star, Bus, Ring, Hybrid)',
              marksHint: 'High-Yield 8M–10M Q',
              examChecklist: [
                'Mesh: 5 nodes with every pair connected (10 duplex links)',
                'Star: Central Hub connected to 4 stations',
                'Bus: Backbone cable with Terminators at both ends, Taps, and Drop-lines',
                'Ring: 6 stations with directional arrows and Repeater boxes',
                'Hybrid: Central Hub driving 3 separate Bus segments',
              ],
            },
          ],
        },
        {
          heading: 'Categories of Networks: LAN, MAN, WAN & Intranet / Extranet / Internet',
          bullets: [
            '**LAN (Local Area Network)**: Short distances (office, building, campus); privately owned; provides local interconnectivity and resource sharing.',
            '**MAN (Metropolitan Area Network)**: Spans a city or large campus (e.g., cable TV / municipal high-speed backbone).',
            '**WAN (Wide Area Network)**: Long geographical distances (countries/continents); interconnects switches, routers, and modems.',
            '**Intranet vs Extranet vs Internet** (Slide 1.25): An **Intranet** creates connections inside an organization; an **Extranet** extends connections outside an organization (to suppliers, customers); the **Internet** connects computers worldwide.',
          ],
          table: {
            title: 'LAN vs WAN Comparison (Exact Table from Slide 1.23)',
            headers: ['Parameter', 'LAN (Local Area Network)', 'WAN (Wide Area Network)'],
            rows: [
              ['Meaning', 'Connects computers in a single office, building, or campus', 'Connects computers over a large geographical area such as countries'],
              ['Ownership', 'Private', 'Private or Public'],
              ['Range', 'Small: up to 10 km', 'Large: beyond 100 km'],
              ['Speed', 'High: typically 10, 100, and 1000 Mbps', 'Low: typically 1.5 Mbps (traditional WAN links)'],
              ['Propagation Delay', 'Short', 'Long'],
              ['Cost', 'Low', 'High'],
              ['Congestion', 'Less', 'More'],
              ['Design & Maintenance', 'Easy', 'Difficult'],
              ['Fault Tolerance', 'More tolerant', 'Less tolerant'],
              ['Media Used', 'Twisted pair (or local fiber/Wi-Fi)', 'Optical fiber or radio waves / satellites'],
              ['Used For', 'College, Hospital, Office', 'Internet'],
              ['Interconnects', 'Interconnects hosts directly', 'Interconnects connecting devices (switches, routers, modems)'],
            ],
          },
        },
      ],
      labId: 'topology-osi',
      examQuestions: [
        'Explain the five physical topologies with neat diagrams, advantages, and disadvantages. (8–10 Marks)',
        'Differentiate between LAN and WAN on at least eight parameters. (6 Marks)',
        'What are the five components of a data communication system? Explain Simplex, Half-Duplex, and Full-Duplex modes. (6 Marks)',
      ],
    },
    {
      id: 'm1-internet',
      moduleId: 1,
      title: '1.3 Internet Organization, Standards (RFC) & Administration',
      syllabusRef: 'Ch. 1.3–1.5 · Attached: U-1-ch-1.pdf (Slides 1.24–1.41)',
      summary:
        'Hierarchical ISP organization (NAP, National/Regional/Local ISPs), step-by-step web browser request execution, RFC maturity and requirement levels, and Internet administrative bodies (ISOC, IAB, IETF, IRTF).',
      blocks: [
        {
          heading: 'Hierarchical Organization of the Internet & ISPs (Figure 1.13)',
          bullets: [
            'An **internet** (lowercase i) is a network of networks; the **Internet** (uppercase I) is the global network connecting computers worldwide.',
            '**Local / Regional ISP**: Provides Internet access to a specific geographic area with a smaller technical support team; connects upward to a National ISP.',
            '**National ISP**: Backbone provider covering cities and towns nationwide with high-speed infrastructure and large support teams.',
            '**NAP (Network Access Point)**: Complex switching stations that interconnect multiple National ISPs together.',
          ],
          diagrams: [
            {
              id: 'fig-1-13-isp',
              figureCode: 'Figure 1.13',
              title: 'Hierarchical Organization of the Internet & ISPs (NAP / National / Regional / Local)',
              marksHint: 'Common 4M Q',
              examChecklist: [
                'Draw NAP (Network Access Point) at the top interconnecting National ISPs',
                'Connect Regional ISPs under National ISPs and Local ISPs at the bottom',
              ],
            },
          ],
        },
        {
          heading: '7 Steps When You Type a Web Address in a Browser (Slides 1.28–1.29)',
          orderedList: [
            '**Connect to Web**: Your PC connects via a **Router** (allows multiple local devices to share the network) and **Modem** (connects to ISP via Cable or DSL).',
            '**Enter URL**: Type the **URL (Uniform Resource Locator)** signaling your destination.',
            '**DNS Lookup**: Query goes to ISP; browser looks up the domain name via **DNS (Domain Name System)**, translating text to IP (e.g., `Google.com` → `64.233.191.255`).',
            '**HTTP Request**: Browser sends an **HTTP (Hypertext Transfer Protocol)** request to the target server using **TCP/IP**.',
            '**Server Response**: Server approves and replies `"200 OK"`, sending website files as **data packets**.',
            '**Reassembly**: Browser reassembles incoming data packets to render the webpage.',
            '**Display**: User interacts with the loaded page.',
          ],
        },
        {
          heading: 'Internet Standards & RFC Maturity Levels (Figure 1.16)',
          paragraphs: [
            'An **Internet Standard** is a thoroughly tested, formalized specification adhered to by Internet implementers. A specification starts as an **Internet Draft** (a working document with no official status and a **6-month lifetime**). Upon recommendation from Internet authorities, it is published as a numbered **RFC (Request for Comment)**.',
          ],
          bullets: [
            '**1. Proposed Standard**: Stable, well-understood specification of sufficient community interest; tested/implemented by several groups. Must stay at least **6 months and two tries** before elevation.',
            '**2. Draft Standard**: Elevated after at least **two successful independent and interoperable implementations**. After **4 months and two tries** without major issues, becomes an Internet Standard.',
            '**3. Internet Standard**: Reached after demonstrated successful widespread implementation.',
            '**4. Historic**: Significant historically; superseded by newer specs or never completed maturity.',
            '**5. Experimental**: Describes experimental work that does not affect operational Internet; must NOT be implemented in production services.',
            '**6. Informational**: General, historical, or tutorial material, often written by non-Internet organizations or vendors.',
          ],
          diagrams: [
            {
              id: 'fig-1-16-rfc-only',
              figureCode: 'Figure 1.16',
              title: 'Maturity Levels of an RFC (Internet Draft → Internet Standard)',
              marksHint: 'Common 6M Q',
              examChecklist: [
                'RFC Flow: Internet draft → Proposed standard → (Six months and two tries) → Draft standard → (Four months and two tries) → Internet standard → Historic',
                'Show Experimental (left) and Informational (right) connecting via dashed paths',
              ],
            },
          ],
        },
        {
          heading: 'Five RFC Requirement Levels',
          items: [
            {
              badge: '1',
              title: 'Required',
              meta: 'Examples: IP, ICMP',
              points: [
                'An RFC is labeled **Required** when every single Internet system must implement it to achieve minimum conformance—for example, core protocols like **IP** and **ICMP**.',
              ],
            },
            {
              badge: '2',
              title: 'Recommended',
              meta: 'Examples: FTP, TELNET',
              points: [
                'A **Recommended** RFC is not mandatory for minimum conformance, but it is strongly encouraged because it is widely useful across Internet hosts—such as **FTP** and **TELNET**.',
              ],
            },
            {
              badge: '3',
              title: 'Elective',
              meta: 'Optional Extensions',
              points: [
                'An **Elective** RFC is neither required nor recommended; an organization or vendor may choose to implement it purely for its own benefit.',
              ],
            },
            {
              badge: '4',
              title: 'Limited Use',
              meta: 'Experimental Specs',
              points: [
                'A **Limited Use** RFC should only be deployed in narrow, specialized situations; most **Experimental RFCs** fall into this category.',
              ],
            },
            {
              badge: '5',
              title: 'Not Recommended',
              meta: 'Deprecated Protocols',
              points: [
                'A **Not Recommended** RFC is inappropriate for general Internet use; **Historic** and deprecated specifications are placed here.',
              ],
            },
          ],
        },
        {
          heading: 'Internet Administration Bodies',
          bullets: [
            '**ISOC (Internet Society)**: International nonprofit founded in **1992** to support the Internet standards process by maintaining IAB, IETF, IRTF, and IANA, and promoting scholarly research.',
            '**IAB (Internet Architecture Board)**: Technical advisor to ISOC. Oversees continuing development of TCP/IP suite, manages editorial publication of **RFCs**, acts as external liaison to other standards bodies, and operates via IETF & IRTF.',
            '**IETF (Internet Engineering Task Force)**: Forum of working groups managed by **IESG** (Internet Engineering Steering Group). Identifies operational problems, proposes solutions, and develops/reviews Internet standard specs across **9 defined areas** (applications, protocols, routing, network management, next generation/IPng, security, etc.).',
            '**IRTF (Internet Research Task Force)**: Forum of working groups managed by **IRSG** (Internet Research Steering Group). Focuses on **long-term research topics** related to protocols, applications, architecture, and technology.',
          ],
        },
      ],
      examQuestions: [
        'Explain the maturity levels and requirement levels of an RFC with a neat diagram. (6–8 Marks)',
        'Describe the roles of ISOC, IAB, IETF, and IRTF in Internet Administration. (6 Marks)',
      ],
    },
    {
      id: 'm1-osi-tcpip',
      moduleId: 1,
      title: '1.4 Network Models: Protocol Layering, OSI Model, TCP/IP & Addressing',
      syllabusRef: 'Ch. 2.1–2.3 · Attached: U-1-ch-2.pdf (Slides 2.1–2.79)',
      summary:
        'Layered architecture (postal letter analogy), all 7 layers of the ISO-OSI model with exact functions, encapsulation/decapsulation, why OSI failed to replace TCP/IP, TCP/IP protocol suite mapping, and the 4 levels of addressing.',
      blocks: [
        {
          heading: 'Protocol Layering & Postal Mail Hierarchy (Figure 2.1)',
          paragraphs: [
            'Complex communication is broken into modular hierarchical tasks. In the postal mail analogy: **Higher layer** (write letter, put in envelope, drop in mailbox / read letter), **Middle layer** (carry letter between mailbox and post office), **Lower layer** (carrier transports parcel between post offices). Each layer uses services from the layer directly below it and provides services to the layer above.',
          ],
        },
        {
          heading: 'The ISO-OSI 7-Layer Reference Model',
          paragraphs: [
            'Introduced in the late 1970s by **ISO (International Organization for Standardization, established 1947)**. OSI stands for **Open Systems Interconnection** — an open, vendor-independent layered model (not a protocol itself). Layers 7–5 are the **Software (User Support) Layers**, Layer 4 is the **Heart of OSI (Network Independent Layer)**, and Layers 3–1 are the **Hardware (Network Support) Layers**.',
          ],
          items: [
            {
              badge: 'Layer 7',
              title: 'Application Layer',
              meta: 'PDU: Message (H7 + D7)',
              summary:
                'The Application layer is the topmost layer that enables users and software programs to directly access network resources such as web browsing, email, file transfer, and virtual terminals.',
              points: [
                'The data unit created here is a **Message** (`H7 + D7`), and common protocols working at this layer include `HTTP`, `FTP`, `SMTP`, `DNS`, `TELNET`, and `SNMP`.',
                'It uses human-friendly specific addresses like website URLs and email addresses.',
              ],
            },
            {
              badge: 'Layer 6',
              title: 'Presentation Layer',
              meta: 'PDU: Data (H6 + D6)',
              summary:
                'The Presentation layer handles the syntax and formatting of the data exchanged so two completely different computers can understand each other.',
              points: [
                'It performs three essential jobs: **Translation** (converting between character formats such as `ASCII` ↔ `EBCDIC`), **Compression** (reducing the number of bits to save bandwidth), and **Encryption / Decryption** (`SSL/TLS`) to protect privacy.',
                'Its data unit is formatted **Data** (`H6 + D6`).',
              ],
            },
            {
              badge: 'Layer 5',
              title: 'Session Layer',
              meta: 'PDU: Data (H5 + syn + D5)',
              summary:
                'The Session layer acts as the network dialog controller—it opens, manages, synchronizes, and closes ongoing communication sessions between two applications (and can be skipped if an application does not need it).',
              points: [
                'It provides **Dialog control** (deciding half-duplex or full-duplex turns), **Synchronization** (inserting `syn` checkpoints so a large transfer can resume instead of restarting on failure), and session authentication/authorization (such as an online banking login).',
              ],
            },
            {
              badge: 'Layer 4',
              title: 'Transport Layer (Heart of OSI)',
              meta: 'PDU: Segments (H4 + D4)',
              summary:
                'Called the **Heart of OSI**, the Transport layer is responsible for **reliable process-to-process delivery** of the entire message from a specific running program on the sender to the exact matching program on the receiver.',
              points: [
                'It breaks large messages into numbered **Segments** (`H4 + D4`) and reassembles them in order at the destination, while handling end-to-end flow control, error control, and connection control (`TCP` connection-oriented vs `UDP` connectionless).',
                'To identify individual running processes, it attaches a **16-bit Port Address** (`0–65535`).',
              ],
            },
            {
              badge: 'Layer 3',
              title: 'Network Layer',
              meta: 'PDU: Packets (H3 + D3)',
              summary:
                'The Network layer is responsible for **source-to-destination (host-to-host) delivery** of individual **Packets** (`H3 + D3`), even when the source and destination are separated by many interconnected networks.',
              points: [
                'It handles two primary jobs: adding a universal **Logical (IP) address** (32-bit IPv4 or 128-bit IPv6) and performing **Routing / Path determination** (`OSPF`, `BGP`, `IS-IS`) through **Routers** to choose the best path across the internetwork.',
              ],
            },
            {
              badge: 'Layer 2',
              title: 'Data Link Layer',
              meta: 'PDU: Frames (H2 + D2 + T2)',
              summary:
                'The Data Link layer is responsible for **hop-to-hop (node-to-node) delivery** across a single physical link, turning the raw physical wire into an error-free link for the Network layer above it.',
              points: [
                'It wraps packets into **Frames** (`H2 + D2 + T2`)—notably, it is the **only layer that adds a Trailer (`T2`)** containing error-checking bits (CRC/FCS). It also handles **Physical (MAC) addressing** (48-bit MAC), flow control, error control, and Media Access Control.',
                'Common devices operating at this layer are **Switches, Bridges, and NICs**.',
              ],
            },
            {
              badge: 'Layer 1',
              title: 'Physical Layer',
              meta: 'PDU: Individual Bits (0101...)',
              summary:
                'The Physical layer moves raw **individual bits (`0101...`)** from one node to the very next node over a physical transmission medium.',
              points: [
                'It defines the mechanical and electrical specifications of cables and connectors, how binary bits are encoded into electrical/optical/radio signals (line coding), the bit rate, bit synchronization, line configuration, and physical topology.',
                'It operates over copper cables, optical fiber, and Wi-Fi radio waves using devices like **Repeaters and Hubs**.',
              ],
            },
          ],
          callout: {
            kind: 'exam',
            title: 'Three Reasons for Lack of OSI Model’s Commercial Success (Slide 2.64 — Classic 4M Q!)',
            text: '1) OSI was completed AFTER TCP/IP was already widely deployed with huge investments; switching cost too much. 2) Some OSI layers (especially Session and Presentation) were never fully defined with complete protocols/software. 3) Early OSI implementations did not achieve high enough performance to justify replacing TCP/IP.',
          },
          diagrams: [
            {
              id: 'fig-2-4-osi-encap',
              figureCode: 'Figures 2.3, 2.4 & 2.15',
              title: 'OSI 7-Layer Peer Interaction, Encapsulation (H7–H2+T2) & Summary',
              marksHint: 'Guaranteed 8M–10M Q',
              examChecklist: [
                'Draw all 7 layers from Physical (1) bottom to Application (7) top on both Device A and Device B',
                'Show Intermediate Nodes (Routers) having ONLY Layers 1, 2, 3',
                'Show headers H7→H2 added on sender side, Trailer T2 ONLY at Layer 2 (Data Link)',
                'Show raw binary bits 010101... crossing Transmission Medium',
              ],
            },
          ],
        },
        {
          heading: 'TCP/IP Protocol Suite vs OSI Model (Figure 2.16)',
          bullets: [
            'Originally defined with **4 layers**: **Host-to-Network**, **Internet**, **Transport**, and **Application**. When compared to OSI, often shown as **5 layers**: Physical, Data Link, Network, Transport, Application.',
            '**Application Layer** combines OSI Application + Presentation + Session (`SMTP, FTP, HTTP, DNS, SNMP, TELNET`).',
            '**Transport Layer**: `TCP` (connection-oriented, reliable, feedback), `UDP` (connectionless, fast, no feedback), `SCTP`.',
            '**Network (Internet) Layer**: `IP` (host-to-host datagram delivery) supported by `ARP`, `RARP`, `ICMP`, `IGMP`.',
            '**Host-to-Network (Data Link + Physical)**: Supports any underlying LAN/WAN protocol without defining a single rigid standard.',
          ],
        },
        {
          heading: 'Four Levels of Addressing in TCP/IP (Figures 2.17–2.21)',
          items: [
            {
              badge: '1',
              title: 'Physical (Link / MAC) Address',
              meta: 'Data Link Layer · 48 bits (6 bytes)',
              summary:
                'A physical address (also called a **link** or **MAC address**) identifies a device within its local LAN or WAN and is placed inside the frame by the Data Link layer.',
              points: [
                'The size and format used here depend on the underlying network—in Ethernet LANs, it is a **48-bit (6-byte)** address written as 12 hexadecimal digits separated by colons, such as `07:01:02:01:2C:4B` (Example 2.2).',
                'Because a physical address only has authority over a single local link, it **changes from hop to hop** as the packet passes through routers; each router strips the old frame and attaches the next hop’s physical addresses (Example 2.1, Figures 2.19 & 2.20).',
              ],
            },
            {
              badge: '2',
              title: 'Logical (IP) Address',
              meta: 'Network Layer · 32 bits (IPv4) / 128 bits (IPv6)',
              summary:
                'A logical address (IP address) is required for universal communication across the entire Internet, independent of the physical hardware or local networks along the way.',
              points: [
                'The size and format used here are **32 bits** in IPv4 (or **128 bits** in IPv6), uniquely identifying a host’s connection anywhere on the Internet.',
                'Unlike the physical address, the logical IP address **remains the same from the source host all the way to the destination host** (Example 2.3, Figure 2.20). Note that every router interface has its own unique IP and MAC address pair.',
              ],
            },
            {
              badge: '3',
              title: 'Port Address',
              meta: 'Transport Layer · 16 bits (0–65535)',
              summary:
                'An IP address reaches the right computer, but a computer runs many programs simultaneously (like a browser, email app, and file transfer). The Transport layer uses a **port address** to deliver data to the exact running process.',
              points: [
                'The size and format used here are a **16-bit decimal integer** (`0` to `65535`)—for example, `753` (Example 2.5), port `80` for HTTP, and port `443` for HTTPS.',
                'Just like the logical IP address, the port address **remains the same end-to-end** from the sending application process to the receiving application process (Example 2.4, Figure 2.21).',
              ],
            },
            {
              badge: '4',
              title: 'Specific Address',
              meta: 'Application Layer',
              summary:
                'Some applications provide user-friendly **specific addresses** so people can communicate without having to remember numerical IP or port addresses.',
              points: [
                'The format used here is readable text designed for humans, such as an email address (`user@domain.com`) or a website URL (`www.site.com`).',
                'When you send an email or open a website, DNS and the lower layers automatically translate these specific addresses into the corresponding IP and port addresses.',
              ],
            },
          ],
          callout: {
            kind: 'exam',
            title: 'Critical Exam Rule on Addressing During Transit',
            text: 'As a packet travels from Source Host to Destination Host across routers: **Physical (MAC) addresses change at EVERY hop**, whereas **Logical (IP) addresses and Port addresses stay unchanged end-to-end**!',
          },
          diagrams: [
            {
              id: 'fig-2-16-tcpip-addr',
              figureCode: 'Figures 2.16, 2.18 & 2.20',
              title: 'TCP/IP vs OSI Mapping & Relationship of Layers to Four Addresses',
              marksHint: 'High-Yield 6M–8M Q',
              examChecklist: [
                'Map OSI L5+L6+L7 → TCP/IP Application (HTTP, FTP, SMTP, DNS, TELNET)',
                'Map L4 → Transport (TCP, UDP, SCTP) → Port Addresses',
                'Map L3 → Network/Internet (IP, ICMP, IGMP, ARP, RARP) → Logical Addresses',
                'Map L1+L2 → Host-to-Network → Physical Addresses (changes every hop)',
              ],
            },
          ],
        },
      ],
      examQuestions: [
        'Explain the seven layers of the OSI reference model with neat encapsulation diagrams. Why did OSI fail to replace TCP/IP? (10 Marks)',
        'Compare the OSI model and TCP/IP protocol suite. Explain the four levels of addressing used in TCP/IP with examples. (8 Marks)',
      ],
    },
    {
      id: 'm1-signals-impairment',
      moduleId: 1,
      title: '1.5 Physical Layer-1: Data & Signals, Transmission Impairment, Data Rate Limits & Performance',
      syllabusRef: 'Ch. 3.1, 3.3–3.6 · Attached: U-1-ch-3.pdf (Slides 3.1–3.51)',
      summary:
        'Analog vs digital data & signals, the three transmission impairments (Attenuation with dB/dBm, Distortion, Noise with SNR), Nyquist & Shannon data rate limits, and network performance metrics (Bandwidth, Throughput, Latency, BDP, RTT) with EVERY solved numerical from the notes.',
      blocks: [
        {
          heading: 'Analog vs Digital Data and Signals (Figure 3.1)',
          bullets: [
            '**Electromagnetic Transformation**: To be transmitted across a medium, data must be transformed into electromagnetic signals.',
            '**Analog Data**: Continuous information taking continuous values (e.g., human voice, analog clock hands moving continuously from 10:10 to 10:11).',
            '**Digital Data**: Discrete states taking discrete values (e.g., binary 0s and 1s, digital clock jumping from 10:10 to 10:11).',
            '**Analog Signal**: Can have an **infinite number of values** in a continuous range; typically periodic sine waves in data communications.',
            '**Digital Signal**: Can have only a **limited (finite) number of discrete values** (e.g., 2 levels or 4 levels); typically non-periodic.',
          ],
        },
        {
          heading: 'Transmission Impairment (Figure 3.25): Attenuation, Distortion & Noise',
          bullets: [
            '**1. Attenuation**: Loss of signal energy while overcoming the resistance of the transmission medium. Compensated using **Amplifiers** (for analog) or Repeaters (for digital). Measured using **Decibel (dB)** — negative dB means attenuation (loss), positive dB means amplification (gain). Absolute power in milliwatts is measured in **$dB_m$**.',
            '**2. Distortion**: Change in the form or shape of a **composite signal** made of different frequencies. Because different frequency components travel at slightly different propagation speeds through a medium, they arrive **out of phase** at the receiver even though they were in phase at the sender.',
            '**3. Noise**: Unwanted external energy corrupting the transmitted signal. Four main types: **Thermal noise** (random motion of electrons in wire), **Induced noise** (from motors/appliances acting as transmitting antennas), **Crosstalk** (effect of one wire on another), and **Impulse noise** (sudden high-energy spikes from power lines or lightning). Measured by **Signal-to-Noise Ratio (SNR)**.',
          ],
          formulas: [
            { label: 'Decibel (Relative Power Loss/Gain)', latex: '\\text{dB} = 10 \\log_{10}\\!\\left(\\frac{P_2}{P_1}\\right)', where: 'P₁ = input power, P₂ = output power (negative = loss, positive = gain)' },
            { label: 'Decibel-milliwatt (Absolute Power)', latex: '\\text{dB}_m = 10 \\log_{10}(P_m)', where: '$P_m$ = power in milliwatts (mW)' },
            { label: 'Signal-to-Noise Ratio', latex: '\\text{SNR} = \\frac{\\text{Average Signal Power}}{\\text{Average Noise Power}}, \\qquad \\text{SNR}_{\\text{dB}} = 10 \\log_{10}(\\text{SNR})', where: 'High SNR = clean signal; Low SNR = noise corrupts signal' },
          ],
          diagrams: [
            {
              id: 'fig-3-25-impairments',
              figureCode: 'Figures 3.1 & 3.25',
              title: 'Analog vs Digital Signals & Three Transmission Impairments (Attenuation, Distortion, Noise)',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Attenuation: Full sine wave → smaller attenuated wave → Amplifier triangle → restored wave',
                'Distortion: Composite wave + 3 in-phase components at sender → out-of-phase components & deformed wave at receiver',
                'Noise: Sent wave + noisy spikes → corrupted received wave; also show Large SNR vs Small SNR',
              ],
            },
          ],
        },
        {
          heading: 'Data Rate Limits: Nyquist Bit Rate & Shannon Capacity',
          paragraphs: [
            'Data rate (in bps, Kbps, Mbps, Gbps, Tbps) depends on **three factors**: (1) **Bandwidth available**, (2) **Level of signals** ($L$), and (3) **Quality of the channel** (level of noise).',
          ],
          formulas: [
            { label: 'Nyquist Bit Rate (Noiseless Channel)', latex: '\\text{BitRate} = 2 \\times B \\times \\log_2 L', where: 'B = channel bandwidth (Hz), L = number of discrete signal levels' },
            { label: 'Shannon Capacity (Noisy Channel)', latex: '\\text{Capacity} = B \\times \\log_2(1 + \\text{SNR})', where: 'B = bandwidth (Hz), SNR = linear signal-to-noise ratio (NOT dB!)' },
          ],
          callout: {
            kind: 'warning',
            title: 'Critical Exam Trap in Shannon Formula!',
            text: 'If the exam gives SNR in dB (e.g., $\\text{SNR}_{\\text{dB}} = 36$), you MUST first convert to linear SNR via $\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}$ before plugging into $B\\log_2(1+\\text{SNR})$!',
          },
        },
        {
          heading: 'Network Performance Metrics (Slides 3.38–3.51)',
          bullets: [
            '**Bandwidth**: Maximum amount of information that can be transmitted over a link in a specific time (bps, Kbps, Mbps, Gbps — analogous to the cross-sectional area of a pipe).',
            '**Throughput**: The **actual** amount of data successfully passing through a connection per second (always $\\le$ Bandwidth).',
            '**Latency (Delay)**: Total time for an entire message to completely arrive at the destination from the time the first bit is sent out. Consists of four components: **Propagation time + Transmission time + Queuing time + Processing delay**.',
            '**Propagation Time**: Time required for a single bit to travel from source to destination ($\\text{Distance} / \\text{Propagation Speed}$). Speed depends on medium and signal frequency.',
            '**Speed**: How fast information is received / bit transfer rate of the circuit.',
            '**Bandwidth-Delay Product (BDP)**: Defines the **number of bits that can fill the link** (volume of the pipe = Cross-section Bandwidth $\\times$ Length Delay).',
            '**Round Trip Time (RTT / RTD)**: Length of time for a signal to be sent PLUS the length of time for an acknowledgment of that signal to be received.',
          ],
          formulas: [
            { label: 'Total Latency', latex: '\\text{Latency} = \\text{Propagation Time} + \\text{Transmission Time} + \\text{Queuing Time} + \\text{Processing Delay}' },
            { label: 'Propagation & Transmission Time', latex: 'T_{\\text{prop}} = \\frac{\\text{Distance}}{\\text{Propagation Speed}}, \\qquad T_{\\text{trans}} = \\frac{\\text{Message Size (bits)}}{\\text{Bandwidth (bps)}}' },
            { label: 'Bandwidth-Delay Product', latex: '\\text{BDP} = \\text{Bandwidth} \\times \\text{Delay}' },
          ],
          diagrams: [
            {
              id: 'fig-3-bdp-pipe',
              figureCode: 'Performance Pipe Diagram',
              title: 'Bandwidth, Throughput, Latency & Bandwidth-Delay Product Pipe Model',
              marksHint: 'Great 4M–6M Visual',
              examChecklist: [
                'Draw cylindrical pipe: Cross-section = Bandwidth, Length = Delay (Latency)',
                'Volume inside pipe = Bandwidth × Delay (bits filling the link)',
                'Show Throughput as actual stream width inside the pipe',
              ],
            },
          ],
        },
      ],
      labId: 'impairment',
      numericals: [
        {
          id: 'm1-num-1',
          title: 'Attenuation Loss (Slide 3.15)',
          problem: 'A signal travels through a transmission medium and its power is reduced to one-half. Calculate the attenuation in dB.',
          given: ['$P_2 = 0.5 P_1$'],
          steps: [
            { text: 'Apply the decibel formula:', latex: '\\text{dB} = 10\\log_{10}\\!\\left(\\frac{P_2}{P_1}\\right) = 10\\log_{10}(0.5)' },
            { text: 'Evaluate $\\log_{10}(0.5) = -0.3010$:', latex: '\\text{dB} = 10 \\times (-0.3010) = -3.01\\text{ dB} \\approx -3\\text{ dB (loss)}' },
          ],
          answer: '-3 dB (approx. loss of 3 dB means half power)',
        },
        {
          id: 'm1-num-2',
          title: 'Amplifier Gain & Cascaded dB (Slides 3.16–3.17)',
          problem: '(a) A signal travels through an amplifier and its power is increased 20 times. Calculate power gain. (b) A signal goes from Point 1→2 (-3 dB), 2→3 (+7 dB amplifier), and 3→4 (-3 dB). Find resultant dB.',
          steps: [
            { text: '(a) With $P_2 = 20P_1$:', latex: '\\text{dB} = 10\\log_{10}(20) = 10 \\times 1.301 = +13.01\\text{ dB} \\approx +13\\text{ dB (gain)}' },
            { text: '(b) Decibels are additive across cascaded stages:', latex: '\\text{dB}_{\\text{total}} = -3 + 7 - 3 = +1\\text{ dB}' },
          ],
          answer: '(a) +13 dB gain · (b) +1 dB net gain',
        },
        {
          id: 'm1-num-3',
          title: 'Power from dBm (Slide 3.19)',
          problem: 'Calculate the power of a signal in milliwatts if its $\\text{dB}_m$ is $-30$.',
          steps: [
            { text: 'Use $\\text{dB}_m = 10\\log_{10} P_m$:', latex: '-30 = 10\\log_{10} P_m \\implies \\log_{10} P_m = -3' },
            { text: 'Take antilog base 10:', latex: 'P_m = 10^{-3}\\text{ mW} = 0.001\\text{ mW}' },
          ],
          answer: 'P_m = 10⁻³ mW (1 μW)',
        },
        {
          id: 'm1-num-4',
          title: 'SNR & SNR_dB Calculation (Slides 3.23–3.24)',
          problem: 'Average power of a signal is $10\\text{ mW}$ and average power of noise is $1\\ \\mu\\text{W}$. Find $\\text{SNR}$ and $\\text{SNR}_{\\text{dB}}$.',
          given: ['$P_{\\text{signal}} = 10\\text{ mW} = 10^{-2}\\text{ W}$', '$P_{\\text{noise}} = 1\\ \\mu\\text{W} = 10^{-6}\\text{ W}$'],
          steps: [
            { text: 'Compute linear SNR:', latex: '\\text{SNR} = \\frac{10^{-2}}{10^{-6}} = 10^4 = 10{,}000' },
            { text: 'Convert to decibels:', latex: '\\text{SNR}_{\\text{dB}} = 10\\log_{10}(10{,}000) = 10 \\times 4 = 40\\text{ dB}' },
          ],
          answer: 'SNR = 10,000 and SNR_dB = 40 dB',
        },
        {
          id: 'm1-num-5',
          title: 'Nyquist Bit Rate — All 3 Class Examples (Slides 3.30–3.32)',
          problem: '(1) Noiseless channel $B=4000\\text{ Hz}, L=2$. (2) $B=4000\\text{ Hz}, L=4$. (3) $B=20\\text{ kHz}$, need $280\\text{ kbps}$; how many levels $L$ required?',
          steps: [
            { text: '(1) For $L=2$:', latex: '\\text{BitRate} = 2 \\times 4000 \\times \\log_2(2) = 8000\\text{ bps}' },
            { text: '(2) For $L=4$:', latex: '\\text{BitRate} = 2 \\times 4000 \\times \\log_2(4) = 2 \\times 4000 \\times 2 = 16{,}000\\text{ bps}' },
            { text: '(3) Solve for $L$ with $280\\text{ kbps} = 2 \\times 20\\text{ kHz} \\times \\log_2 L$:', latex: '\\log_2 L = \\frac{280}{40} = 7 \\implies L = 2^7 = 128\\text{ levels}' },
          ],
          answer: '(1) 8,000 bps · (2) 16,000 bps · (3) L = 128 levels',
        },
        {
          id: 'm1-num-6',
          title: 'Shannon Capacity — All 3 Class Examples (Slides 3.34–3.37)',
          problem: '(1) Extremely noisy channel ($\\text{SNR} \\approx 0$). (2) $B=3000\\text{ Hz}, \\text{SNR}=3162$. (3) $\\text{SNR}_{\\text{dB}}=36, B=2\\text{ MHz}$. Find channel capacity.',
          steps: [
            { text: '(1) When $\\text{SNR}=0$:', latex: 'C = B\\log_2(1 + 0) = B \\times 0 = 0\\text{ bps (regardless of bandwidth!)}' },
            { text: '(2) Telephone line example:', latex: 'C = 3000 \\times \\log_2(1 + 3162) = 3000 \\times 11.627 = 34{,}881\\text{ bps}' },
            { text: '(3) First convert $\\text{SNR}_{\\text{dB}}=36$ to linear SNR:', latex: '\\text{SNR} = 10^{36/10} = 10^{3.6} = 3981' },
            { text: 'Plug into Shannon formula:', latex: 'C = 2\\text{ MHz} \\times \\log_2(1 + 3981) = 2 \\times 11.959 = 23.91 \\approx 24\\text{ Mbps}' },
          ],
          answer: '(1) 0 bps · (2) 34,881 bps · (3) ≈ 24 Mbps',
        },
        {
          id: 'm1-num-7',
          title: 'Throughput, Propagation Time & BDP (Slides 3.43, 3.44, 3.51)',
          problem: '(a) Network of 10 Mbps passes 12,000 frames/min, each 10,000 bits. Find Throughput. (b) Distance = 12,000 km, speed = $2.4\\times 10^8\\text{ m/s}$. Find Propagation Time. (c) Link capacity = 512 Kbps, RTT = 1000 ms. Find Bandwidth-Delay Product.',
          steps: [
            { text: '(a) Throughput:', latex: '\\text{Throughput} = \\frac{12{,}000 \\times 10{,}000}{60} = 2{,}000{,}000\\text{ bps} = 2\\text{ Mbps}' },
            { text: '(b) Propagation time:', latex: 'T_{\\text{prop}} = \\frac{12{,}000 \\times 1000\\text{ m}}{2.4 \\times 10^8\\text{ m/s}} = 0.05\\text{ s} = 50\\text{ ms}' },
            { text: '(c) Bandwidth-Delay Product:', latex: '\\text{BDP} = (512 \\times 1000\\text{ bps}) \\times (1000 \\times 10^{-3}\\text{ s}) = 512{,}000\\text{ bits} = 64{,}000\\text{ bytes} = 62.5\\text{ KB}' },
          ],
          answer: '(a) 2 Mbps · (b) 50 ms · (c) 512,000 bits = 62.5 KB',
        },
      ],
      examQuestions: [
        'Explain the three causes of transmission impairment with neat diagrams and formulas. (8 Marks)',
        'State Nyquist Bit Rate and Shannon Capacity theorems. Solve numericals with SNR given in dB. (6–8 Marks)',
        'Define Bandwidth, Throughput, Latency, Bandwidth-Delay Product, and RTT with formulas. (6 Marks)',
      ],
    },
  ],
};
