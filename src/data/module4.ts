import { ModuleMeta } from '../types';

export const module4: ModuleMeta = {
  id: 4,
  roman: 'Module IV',
  title: 'Data Link Control, MAC Protocols & IPv4 Addressing',
  subtitle: 'Link-layer addressing, ARP, Framing, Stop-and-Wait, PPP, ALOHA/CSMA/CD/CA, Controlled Access, Channelization, CIDR, DHCP & NAT',
  hours: '08 Hours',
  textbookChapters: 'Forouzan 5E: Ch. 9.1–9.2, 11.1–11.2, 11.4, 12.1–12.3, 18.4',
  accentHex: '#B45309',
  topics: [
    {
      id: 'm4-dll-arp',
      moduleId: 4,
      title: '4.1 Data-Link Layer Introduction, Link-Layer Addressing & ARP',
      syllabusRef: 'Ch. 9.1–9.2 · Attached: Module 4 Data Link Control (2).pdf (Pages 1–28)',
      summary:
        'Node-to-node scope, encapsulation at every router, DLC vs MAC sublayers, Unicast/Multicast/Broadcast MAC addresses, and Address Resolution Protocol (ARP) with caching and packet format.',
      blocks: [
        {
          heading: 'Data-Link Layer Scope, Nodes, Links & Sublayers',
          bullets: [
            '**Nodes and Links**: Hosts and routers are **nodes**; the LANs and WANs between them are **links**. Communication at the Data-Link layer is strictly **node-to-node (hop-to-hop)**.',
            '**Encapsulation & Decapsulation**: Source host only encapsulates; destination host only decapsulates; **every intermediate router MUST both decapsulate and re-encapsulate** because (1) adjacent links may use different protocols/frame formats, and (2) link-layer (MAC) addresses change on every link. A router with 3 links has 3 Data-Link layers and 3 pairs of (IP, MAC) addresses.',
            '**Core Services**: **Framing**, **Flow Control** (producer vs consumer — either drop frames when buffer full OR send feedback to stop/slow down), **Error Control** (detect via CRC, then correct OR discard & retransmit), and **Congestion Control** (rare at DLL; usually handled end-to-end at Network/Transport).',
            '**Two Link Types & Two Sublayers**: **Point-to-point link** (dedicated to 2 devices) vs **Broadcast link** (shared). Hence DLL splits into **DLC (Data Link Control)** — handles issues common to both link types — and **MAC (Media Access Control)** — handles shared broadcast-link access only.',
          ],
        },
        {
          heading: 'Link-Layer Addressing & Three Address Types (Figures 9.5, 9.11–9.14)',
          bullets: [
            '**Why Both IP and MAC Addresses Are Needed**: In a connectionless internetwork, IP addresses (`N1`, `N8`) stay **unchanged** end-to-end so the packet knows its source and final destination, while link-layer addresses (`L1→L2`, `L4→L5`, `L7→L8`) **change at every hop** to carry the frame across each physical link. Note header order: IP header is `(Source, Destination)`, whereas Link header is often drawn `(Destination, Source)` in Forouzan.',
            '**Unicast Address (1-to-1)**: Assigned to a single host/router interface. Example 9.1 (48-bit Ethernet): `A3:34:45:11:92:F1` (note: in standard IEEE 802.3, LSB of first byte = `0` even for unicast, `1` odd for multicast; *note that Slide 15–16 prints `A3` for unicast and `A2` even for multicast — remember the definition of 1-to-1 vs 1-to-many!*).',
            '**Multicast Address (1-to-Many)**: Local to the link; delivered to a group of hosts.',
            '**Broadcast Address (1-to-All)**: All 48 bits are `1`s: **`FF:FF:FF:FF:FF:FF`** (Example 9.3).',
          ],
          diagrams: [
            {
              id: 'fig-9-5-link-addr',
              figureCode: 'Figure 9.5',
              title: 'Hop-to-Hop Link Addressing vs Unchanged End-to-End IP Addressing',
              marksHint: 'Common 4M–6M Q',
              examChecklist: [
                'Show IP addresses (N1, N8) unchanged across all 3 links while Link addresses change (L1/L2 → L4/L5 → L7/L8)',
              ],
            },
          ],
        },
        {
          heading: 'Address Resolution Protocol — ARP (Figures 9.7 & 9.8)',
          bullets: [
            '**Purpose**: Maps a known next-hop **IPv4 address** to its unknown **link-layer (MAC) address** on the local link.',
            '**Operation**: (1) Sender **broadcasts** an **ARP Request** (`Operation = 1`, destination MAC = `FF:FF:FF:FF:FF:FF`, target MAC empty) containing Sender MAC, Sender IP, and Target IP. (2) Every node on the LAN processes it, but ONLY the node whose IP matches sends back a **unicast ARP Reply** (`Operation = 2`) containing its MAC address.',
            '**Why Caching Makes ARP Efficient (Slide 20 Numerical Proof)**: With 20 hosts (A, B, and 18 others) and 10 datagrams/sec from A to B: *Without ARP* (broadcasting every datagram), 18 other hosts process & discard $18 \\times 10 = 180$ frames. *With ARP + Cache*, A sends ONLY 1 broadcast ARP request (18 discards), caches B’s MAC, and sends all 10 datagrams as unicast — **10× less broadcast overhead!**',
            '**ARP Packet Format (Figure 9.8)**: Encapsulated directly inside a Data-Link frame (`EtherType = 0x0806`). Key fields: **Hardware Type** (16b; Ethernet = `1`), **Protocol Type** (16b; IPv4 = `0x0800`), **Hardware Length** (8b; 6 bytes), **Protocol Length** (8b; 4 bytes), **Operation** (16b; `1` = Request, `2` = Reply), Source HW/Protocol Addr, Destination HW (empty in request)/Protocol Addr.',
          ],
          diagrams: [
            {
              id: 'fig-9-7-arp',
              figureCode: 'Figures 9.7 & 9.8',
              title: 'ARP Broadcast Request / Unicast Reply & 32-Bit ARP Packet Format',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Figure 9.7: ARP Request = Broadcast (to all stations); ARP Reply = Unicast (directly back to A)',
                'Figure 9.8: 32-bit wide ARP packet with Hardware Type (1), Protocol Type (0x0800), HLen, PLen, Operation (1/2), and 4 address fields',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm4-dlc-ppp',
      moduleId: 4,
      title: '4.2 DLC Services (Framing, Flow/Error Control), Protocols & PPP',
      syllabusRef: 'Ch. 11.1, 11.2, 11.4 · Attached: Module 4 (Pages 29–56)',
      summary:
        'Fixed vs variable framing (Character/Byte stuffing & Bit stuffing), Flow/Error control, Connectionless vs Connection-Oriented DLC, Simple & Stop-and-Wait FSMs, Piggybacking, and Point-to-Point Protocol (PPP Framing & Transition Phases).',
      blocks: [
        {
          heading: 'Framing: Byte Stuffing & Bit Stuffing (Figures 11.2 & 11.4)',
          bullets: [
            '**Why Smaller Frames?**: A single-bit error in a giant frame forces retransmitting the entire message; smaller frames restrict retransmission to one small frame.',
            '**Fixed-Size Framing**: No explicit delimiter needed; frame size itself defines boundaries (e.g., ATM 53-byte cells).',
            '**Variable-Size — Character-Oriented (Byte-Oriented) Framing**: Data are 8-bit characters; an 8-bit **Flag** marks start & end. If the Flag byte appears inside non-text payload (audio/video/graphics), **Byte Stuffing (Character Stuffing)** inserts an extra **Escape (`ESC`)** byte before it. If `ESC` itself appears in data, another `ESC` is stuffed before it (`ESC → ESC ESC`). Receiver removes the stuffed `ESC` bytes.',
            '**Variable-Size — Bit-Oriented Framing**: Payload is an arbitrary sequence of bits delimited by the special 8-bit flag **`01111110`**. **Bit Stuffing Rule**: Whenever sender encounters a **`0` followed by five consecutive `1`s (`011111`)** in the payload, it **always stuffs an extra `0` bit** regardless of the next bit! Receiver deletes the `0` immediately after any `011111` (unstuffing).',
          ],
          diagrams: [
            {
              id: 'fig-11-stuffing',
              figureCode: 'Figures 11.2 & 11.4',
              title: 'Byte (Character) Stuffing & Bit Stuffing Framing Diagrams',
              marksHint: 'Common 6M Q',
              examChecklist: [
                'Byte Stuffing: Flag → ESC Flag; ESC → ESC ESC',
                'Bit Stuffing: 0001111111001111101000 → stuff 0 after every 011111 → 000111110110011111001000',
              ],
            },
          ],
        },
        {
          heading: 'Flow/Error Control & Connectionless vs Connection-Oriented DLC',
          bullets: [
            '**Two DLL Error Control Methods** (both use CRC): (1) Silently discard corrupted frame, deliver valid frame (used in wired Ethernet LANs). (2) Silently discard corrupted frame, send **ACK** for valid frame (combines flow & error control; missing ACK signals error).',
            '**Connectionless DLC**: Frames are independent, unnumbered, unordered (common in wired LANs).',
            '**Connection-Oriented DLC**: Uses **Setup → Transfer → Teardown** phases; frames are numbered and delivered in strict order (used in some PPP, wireless LANs, WANs).',
          ],
        },
        {
          heading: 'Data-Link Layer Protocols: Simple, Stop-and-Wait & Piggybacking (Figures 11.8–11.13)',
          bullets: [
            '**1. Simple Protocol**: Neither flow control nor error control. Receiver always ready and assumed never overwhelmed. Both Sender and Receiver FSMs have a single **Ready** state.',
            '**2. Stop-and-Wait Protocol**: Uses **both flow and error control**. Sender transmits 1 frame, saves a copy, starts a **timer**, and moves from `Ready` → `Blocking` state. If **Time-out** occurs (frame or ACK lost/corrupted), sender resends saved frame and restarts timer. On **Error-free ACK**, stops timer, discards copy, returns to `Ready`.',
            '**Sequence & ACK Numbers in Stop-and-Wait (Figure 11.13)**: Without numbering, a lost ACK causes a duplicate frame delivery! Adding 1-bit modulo-2 **Sequence Numbers (`0, 1`)** and **ACK Numbers** (`ACK 1` means *"Frame 0 received, expecting Frame 1"*) allows the receiver to recognize and discard duplicate frames while re-sending the ACK.',
            '**3. Piggybacking**: For bidirectional traffic, attaches the outgoing **ACK** inside a data frame traveling in the opposite direction to save bandwidth.',
          ],
          diagrams: [
            {
              id: 'fig-11-stopwait',
              figureCode: 'Figures 11.11 & 11.13',
              title: 'Stop-and-Wait Sender FSM & Numbered Sequence Flow Diagram',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Stop-and-Wait FSM: Ready ↔ Blocking (Sender) with Timer start/stop/timeout; Receiver discards corrupted or sends ACK',
                'Flow Diagram: Show Frame 0 → ACK 1, Frame 1 lost → Timeout → Frame 1 resent → ACK 0, duplicate Frame discarded',
              ],
            },
          ],
        },
        {
          heading: 'Point-to-Point Protocol — PPP (Framing & Transition Phases ONLY per Syllabus!)',
          bullets: [
            '**PPP Frame Format (Figure 11.20 — Byte-Oriented)**: `Flag` (`01111110`, 1 byte) | `Address` (`11111111` broadcast, 1 byte) | `Control` (`00000011` unnumbered, 1 byte) | `Protocol` (1–2 bytes; identifies payload e.g., IP/LCP/NCP) | `Payload` (variable, default max 1500 bytes) | `FCS` (2 or 4 bytes CRC) | `Flag` (`01111110`, 1 byte).',
            '**PPP Byte Stuffing**: Uses escape byte **`01111101`** whenever the flag pattern appears in payload.',
            '**PPP Transition Phases (Figure 11.21 — 6 States)**: (1) **Dead**: Line inactive; carrier detected → Establish. (2) **Establish**: LCP negotiates link options; if auth needed → Authenticate, else → Network. (3) **Authenticate**: Verifies identity (PAP/CHAP); success → Network, fail → Terminate. (4) **Network**: NCP configures network layer (e.g., IPCP assigns IP) → Open. (5) **Open**: Actual **Data Transfer State** until carrier drops or user closes → Terminate. (6) **Terminate**: Tears down link → Dead.',
          ],
          diagrams: [
            {
              id: 'fig-11-20-ppp',
              figureCode: 'Figures 11.20 & 11.21',
              title: 'PPP Frame Format & Six Transition Phases State Diagram',
              marksHint: 'Explicitly Named in Syllabus!',
              examChecklist: [
                'PPP Frame: Flag(1B) | Address(1B, 11111111) | Control(1B, 00000011) | Protocol(1-2B) | Payload(Var) | FCS(2-4B) | Flag(1B)',
                'Transition Phases: Dead → Establish → Authenticate → Network → Open (Data Transfer) → Terminate → Dead (with fail arrows back to Dead/Terminate)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm4-random-access',
      moduleId: 4,
      title: '4.3 Media Access Control: Random Access (ALOHA, CSMA, CSMA/CD, CSMA/CA)',
      syllabusRef: 'Ch. 12.1 · Attached: Module 4 (Pages 57–98)',
      summary:
        'Contention methods with exact vulnerable times, throughput formulas, persistence methods, CSMA/CD minimum frame size & collision energy levels, and wireless CSMA/CA (IFS, Contention Window, RTS/CTS, NAV, Hidden Station).',
      blocks: [
        {
          heading: '1. Pure ALOHA & Slotted ALOHA (Figures 12.2–12.6)',
          bullets: [
            'Developed at University of Hawaii (early 1970s). No station controls another; stations contend randomly. Must answer 4 questions: When to access? What if busy? How to know success? What if conflict?',
            '**Pure ALOHA**: Transmit whenever frame is ready; wait $2T_p$ for ACK. If no ACK, increment attempt count $K$; if $K > K_{\\max}$ abort, else pick random $R \\in [0, 2^K - 1]$ and wait backoff time $T_B = R \\times T_p$ (or $R \\times T_{fr}$). **Vulnerable Time = $2 \\times T_{fr}$** (collision occurs if another station starts anywhere in $[t - T_{fr},\\, t + T_{fr}]$).',
            '**Slotted ALOHA**: Divides time into synchronized slots of duration $T_{fr}$; stations may transmit **only at the start of a time slot**. Cuts vulnerable time in half to **$T_{fr}$**, doubling maximum throughput!',
          ],
          formulas: [
            { label: 'Pure ALOHA Vulnerable Time & Throughput', latex: 'T_{\\text{vuln}} = 2 T_{fr}, \\qquad S = G e^{-2G}, \\qquad S_{\\max} = 0.184\\ (18.4\\%) \\text{ at } G = \\tfrac{1}{2}' },
            { label: 'Slotted ALOHA Vulnerable Time & Throughput', latex: 'T_{\\text{vuln}} = T_{fr}, \\qquad S = G e^{-G}, \\qquad S_{\\max} = 0.368\\ (36.8\\%) \\text{ at } G = 1' },
          ],
        },
        {
          heading: '2. CSMA & Three Persistence Methods (Figures 12.7, 12.8 & 12.10)',
          bullets: [
            '**CSMA ("Sense Before Transmit / Listen Before Talk")**: Station checks carrier before sending. Reduces collisions dramatically but **cannot eliminate them** due to finite **propagation delay $T_p$** (Station C senses idle before Station B’s first bit arrives). **Vulnerable Time = $T_p$**.',
            '**1-Persistent**: Continuously senses busy channel; transmits **immediately with probability 1** when idle. Highest chance of collision if multiple stations wait.',
            '**Nonpersistent**: If busy, stops sensing and waits a **random time** before sensing again. Lower collision chance, but lower efficiency (medium sits idle unnecessarily).',
            '**p-Persistent** (slotted channels, slot $\\ge T_p$): When idle, sends with probability **$p$**; with probability **$q = 1 - p$** waits until next slot and senses again (if busy on retry, invokes backoff as if collision occurred). Combines high efficiency + low collisions.',
          ],
        },
        {
          heading: '3. CSMA/CD — Collision Detection for Wired LANs (Figures 12.11–12.13)',
          bullets: [
            'Augments CSMA by **continuously monitoring the medium while transmitting** (full-duplex sensing). If collision occurs, aborts immediately and sends a short **Jamming Signal** so all stations detect the collision, then runs Binary Exponential Backoff ($K < 15$, $R \\in [0, 2^K - 1]$).',
            '**Minimum Frame Size Rule**: Station must still be transmitting after the worst-case round-trip propagation time **$2T_p$** to detect a collision before sending the last bit: **$T_{fr} \\ge 2 T_p$** (for 10 Mbps Ethernet with $T_p = 25.6\\ \\mu\\text{s} \\implies T_{fr} = 51.2\\ \\mu\\text{s} \\implies$ **512 bits = 64 bytes**!).',
            '**Three Channel Energy Levels**: **Zero** (idle), **Normal** (1 station transmitting), **Abnormal** (2× normal energy = collision!).',
            '**Throughput**: Much higher than ALOHA — **~50%** for 1-persistent ($G=1$) and up to **90%** for nonpersistent ($G$ between 3 and 8).',
          ],
          diagrams: [
            {
              id: 'fig-12-13-csmacd',
              figureCode: 'Figure 12.13',
              title: 'CSMA/CD Procedure Flowchart (Collision Detection & Binary Exponential Backoff)',
              marksHint: 'Guaranteed 8M Q',
              examChecklist: [
                'K=0 → Apply Persistence → Transmit & Monitor Continuously → Collision?',
                'If Collision: Abort + Send Jamming Signal → K=K+1 → If K<15 pick R∈[0, 2ᴷ−1], Wait T_B → Retry',
              ],
            },
          ],
        },
        {
          heading: '4. CSMA/CA — Collision Avoidance for Wireless LANs (Figures 12.15 & 12.17)',
          bullets: [
            'In wireless networks, stations cannot easily detect collisions while transmitting (and suffer the **Hidden-Station Problem**). CSMA/CA avoids collisions using **three strategies**: (1) **Interframe Space (IFS)** — defer even after medium senses idle (`DIFS` before RTS, `SIFS` before CTS/Data/ACK); (2) **Contention Window** — time slots chosen randomly via Binary Exponential Backoff (timer freezes if channel becomes busy); (3) **Positive Acknowledgment (ACK)** + timeout.',
            '**Frame Exchange Timeline (Figure 12.17)**: Sense idle → wait **DIFS** → send **RTS (Request to Send)** (carries duration) → Dest waits **SIFS**, replies **CTS (Clear to Send)** → Source waits **SIFS**, sends **Data** → Dest waits **SIFS**, sends **ACK**.',
            '**NAV (Network Allocation Vector) & Hidden-Station Solution**: Other stations hearing RTS or CTS set their virtual carrier-sense timer (**NAV**) for the reserved duration and refrain from sensing/transmitting. Even if hidden Station C cannot hear B’s RTS, C DOES hear A’s CTS and sets its NAV — solving the Hidden-Station Problem!',
          ],
          diagrams: [
            {
              id: 'fig-12-17-csmaca',
              figureCode: 'Figure 12.17',
              title: 'CSMA/CA Frame Exchange Timeline (DIFS / RTS / SIFS / CTS / DATA / ACK) & NAV',
              marksHint: 'Guaranteed 8M Q',
              examChecklist: [
                'Draw lifelines for Source (A), Dest (B), Other/Hidden (C), Other (D)',
                'Show DIFS → RTS → SIFS → CTS (reaches hidden C & D) → NAV bar → SIFS → DATA → SIFS → ACK',
              ],
            },
          ],
        },
      ],
      labId: 'mac-ip-subnet',
      numericals: [
        {
          id: 'm4-num-1',
          title: 'Pure & Slotted ALOHA Vulnerable Time and Throughput (Ex 12.2 & Slides 66–72)',
          problem: 'A shared 200-kbps ALOHA channel transmits 200-bit frames. (a) Find vulnerable time for Pure and Slotted ALOHA. (b) Find successful frames/s when total offered load is 1000, 500, and 250 frames/s for both Pure and Slotted ALOHA.',
          steps: [
            { text: 'Frame transmission time $T_{fr} = 200\\text{ bits} / 200\\text{ kbps} = 1\\text{ ms}$. Pure $T_{\\text{vuln}} = 2\\text{ ms}$; Slotted $T_{\\text{vuln}} = 1\\text{ ms}$.' },
            { text: '1000 frames/s $\\implies G = 1$ frame/ms:', latex: '\\text{Pure: } S = 1\\cdot e^{-2} = 0.135 \\to 135\\text{ fps}; \\quad \\text{Slotted: } S = 1\\cdot e^{-1} = 0.368 \\to 368\\text{ fps (max!)}' },
            { text: '500 frames/s $\\implies G = 1/2$:', latex: '\\text{Pure: } S = 0.5 e^{-1} = 0.184 \\to 92\\text{ fps (max!)}; \\quad \\text{Slotted: } S = 0.5 e^{-0.5} = 0.303 \\to 151\\text{ fps}' },
            { text: '250 frames/s $\\implies G = 1/4$:', latex: '\\text{Pure: } S = 0.25 e^{-0.5} = 0.152 \\to 38\\text{ fps}; \\quad \\text{Slotted: } S = 0.25 e^{-0.25} = 0.195 \\to 49\\text{ fps}' },
          ],
          answer: 'Pure: 135, 92, 38 fps · Slotted: 368, 151, 49 fps',
        },
        {
          id: 'm4-num-2',
          title: 'CSMA/CD Minimum Frame Size (Slide 85)',
          problem: 'A CSMA/CD network has bandwidth $10\\text{ Mbps}$ and maximum propagation time $T_p = 25.6\\ \\mu\\text{s}$. Find the minimum frame size.',
          steps: [
            { text: 'Minimum frame transmission time $T_{fr} = 2 \\times T_p$:', latex: 'T_{fr} = 2 \\times 25.6\\ \\mu\\text{s} = 51.2\\ \\mu\\text{s}' },
            { text: 'Multiply by bandwidth:', latex: '\\text{Min Frame Size} = 10\\text{ Mbps} \\times 51.2\\ \\mu\\text{s} = 512\\text{ bits} = 64\\text{ bytes}' },
          ],
          answer: '512 bits (64 bytes)',
        },
      ],
    },
    {
      id: 'm4-controlled-chan',
      moduleId: 4,
      title: '4.4 Controlled Access & Channelization (FDMA, TDMA, CDMA)',
      syllabusRef: 'Ch. 12.2–12.3 · Attached: Module 4 (Pages 99–106) + Forouzan Ch. 12.3',
      summary:
        'Collision-free Controlled Access (Reservation, Polling Select/Poll, Token Passing & 4 logical ring topologies) and Channelization protocols (FDMA, TDMA, and CDMA with orthogonal Walsh chip codes).',
      blocks: [
        {
          heading: '1. Controlled Access Protocols (Figures 12.18–12.20)',
          bullets: [
            'Stations consult one another so only 1 authorized station sends at a time (**zero collisions**).',
            '**A. Reservation (Figure 12.18)**: Time divided into intervals. Each interval starts with a **Reservation Frame** containing **$N$ minislots** (1 per station). Stations wanting to transmit set a bit in their own minislot, then transmit data frames sequentially after the reservation frame.',
            '**B. Polling (Figure 12.19)**: Primary/Secondary topology; **Primary** controls all exchanges. **Select (`SEL`)** is used when Primary wants to send to a Secondary (`Primary → SEL → ACK ← Data → ACK`). **Poll (`POLL`)** solicits data from Secondaries in turn (returns `NAK` if nothing to send, or `Data` followed by Primary `ACK`).',
            '**C. Token Passing (Figure 12.20)**: Stations form a **logical ring** (predecessor & successor); a special **Token** grants transmission rights. **Token Management** limits hold time, monitors lost tokens, and assigns priorities. Four physical layouts: (1) **Physical Ring** (no successor address needed, single break fails all); (2) **Dual Ring** (auxiliary reverse ring for emergencies — **FDDI / CDDI**); (3) **Bus Ring / Token Bus** (physical bus, token carries successor address — IEEE 802.4); (4) **Star Ring** (physical star with internal ring hub — bypasses failed links easily!).',
          ],
          diagrams: [
            {
              id: 'fig-12-controlled',
              figureCode: 'Figures 12.18, 12.19 & 12.20',
              title: 'Controlled Access: Reservation Minislots, Polling (Select/Poll) & 4 Token Ring Topologies',
              marksHint: 'Common 6M–8M Q',
              examChecklist: [
                'Reservation: 5-minislot reservation frames preceding Data frames for reserved stations',
                'Polling: Primary↔A/B showing SEL→ACK→Data→ACK (Select) and Poll→NAK, Poll→Data→ACK (Poll)',
                'Token Passing: Draw all 4 rings (Physical ring, Dual ring, Bus ring, Star ring with internal hub loop)',
              ],
            },
          ],
        },
        {
          heading: '2. Channelization Protocols (Forouzan Ch. 12.3 — FDMA, TDMA, CDMA)',
          items: [
            {
              badge: '1',
              title: 'FDMA — Frequency-Division Multiple Access',
              meta: 'Shared by Frequency Bands',
              summary:
                'In FDMA, the available channel bandwidth is split into **separate frequency bands**, and each station is assigned its own dedicated band permanently or dynamically.',
              points: [
                'Every station can transmit continuously on its assigned frequency without colliding with others, while small **guard bands** separate neighboring channels to prevent overlap (used in **1G AMPS** cellular telephony).',
              ],
            },
            {
              badge: '2',
              title: 'TDMA — Time-Division Multiple Access',
              meta: 'Shared by Time Slots',
              summary:
                'In TDMA, all stations share the **entire channel bandwidth**, taking turns in repeating **time slots** assigned to each station.',
              points: [
                'Because bursts follow right after one another on the same frequency, stations require strict **time synchronization** using preambles and guard times so transmissions never overlap (used in **2G GSM** cellular networks).',
              ],
            },
            {
              badge: '3',
              title: 'CDMA — Code-Division Multiple Access',
              meta: 'Shared by Orthogonal Chip Codes',
              summary:
                'In CDMA, all stations transmit **simultaneously across the entire bandwidth and the entire time**—instead of separating users by frequency or time, each station is assigned a unique **orthogonal chip code**.',
              points: [
                'Data bits are represented numerically as **`+1`** for bit `1`, **`−1`** for bit `0`, and **`0`** when a station is silent.',
                'Each station’s chip sequence $c_i$ is generated from **Walsh Tables** so it satisfies two orthogonality rules: multiplying a code by itself gives the chip length (**$c_i \\cdot c_i = N$**), while multiplying any two different codes gives zero (**$c_i \\cdot c_j = 0$ for $i \\neq j$**).',
                'On the shared medium, all signals add together into one combined sequence $D = \\sum d_i c_i$. To recover station $k$’s exact bit, the receiver takes the inner product **$(D \\cdot c_k) / N$**—every other station cancels out to zero!',
              ],
            },
          ],
        },
      ],
      numericals: [
        {
          id: 'm4-num-cdma',
          title: 'CDMA Orthogonal Walsh Decoding (Ch. 12.3 Classic Exam Problem)',
          problem: 'Four stations use orthogonal 4-chip Walsh codes: $c_1=[+1,+1,+1,+1]$, $c_2=[+1,-1,+1,-1]$, $c_3=[+1,+1,-1,-1]$, $c_4=[+1,-1,-1,+1]$. Station 1 sends `0` ($-1$), Station 2 sends `0` ($-1$), Station 3 is silent ($0$), Station 4 sends `1` ($+1$). Find the channel signal and show how Receiver recovers Station 2’s bit.',
          steps: [
            { text: 'Multiply each station’s data by its code and sum onto shared channel:' },
            { text: 'Channel $D = (-1)c_1 + (-1)c_2 + (0)c_3 + (+1)c_4$:', latex: 'D = [-1,-1,-1,-1] + [-1,+1,-1,+1] + [0,0,0,0] + [+1,-1,-1,+1] = [-1,\\,-1,\\,-3,\\,+1]' },
            { text: 'To recover Station 2, take dot product $D \\cdot c_2$ and divide by $N=4$:', latex: 'D \\cdot c_2 = (-1)(1) + (-1)(-1) + (-3)(1) + (1)(-1) = -1 + 1 - 3 - 1 = -4 \\implies \\frac{-4}{4} = -1 \\text{ (bit 0!)}' },
          ],
          answer: 'Channel D = [-1, -1, -3, +1]; Station 2 decoded = -1 (bit 0)',
        },
      ],
    },
    {
      id: 'm4-ipv4-dhcp-nat',
      moduleId: 4,
      title: '4.5 IPv4 Addressing, Subnetting (Classful & CIDR), DHCP & NAT',
      syllabusRef: 'Ch. 18.4 · Attached: Module 4 (Pages 107–148)',
      summary:
        '32-bit IPv4 space & notations, Classful classes A–E & depletion, Classless CIDR slash notation, bitwise Address Mask, ICANN block allocation, VLSM subnet design (Ex 18.5), 5 special blocks, DHCP (DORA, format, ports 67/68, FSM), and NAT/PAT.',
      blocks: [
        {
          heading: '1. IPv4 Address Space, Notations & Classful Addressing (Figures 18.16–18.18)',
          bullets: [
            '32-bit unique & universal identifier of a **connection** (not the host) to the Internet. Address space = **$2^{32} = 4{,}294{,}967{,}296$** (~4.29 billion).',
            '**Three Notations (Figure 18.16)**: **Binary** (32 bits in 4 octets), **Dotted-Decimal** (`128.11.3.31`, each byte `0–255`), **Hexadecimal** (`80 0B 03 1F`, 8 hex digits).',
            '**Two-Level Hierarchy (Figure 18.17)**: **Prefix ($n$ bits)** defines the network; **Suffix ($32-n$ bits)** defines the node. Classful addressing became obsolete because fixed class boundaries caused severe **address depletion**:',
          ],
          items: [
            {
              badge: 'Class A',
              title: 'Class A — Large Organizations',
              meta: 'Leading bit: 0 · Range: 0–127 · Prefix: /8',
              summary:
                'Class A addresses start with leading bit **`0`** (first octet `0–127`) and use an **8-bit network prefix (`/8`)**.',
              points: [
                'This gives $2^7 = 128$ networks, each containing a massive **$2^{24} = 16{,}777{,}216$** addresses. Because almost no single organization needs 16.7 million IPs, the vast majority of Class A addresses went unused and wasted.',
              ],
            },
            {
              badge: 'Class B',
              title: 'Class B — Midsize Organizations',
              meta: 'Leading bits: 10 · Range: 128–191 · Prefix: /16',
              summary:
                'Class B addresses start with leading bits **`10`** (first octet `128–191`) and use a **16-bit network prefix (`/16`)**.',
              points: [
                'This provides $2^{14} = 16{,}384$ networks with **$2^{16} = 65{,}536$** addresses per network. Designed for universities and medium-to-large organizations, it still left tens of thousands of addresses unused in most allocations.',
              ],
            },
            {
              badge: 'Class C',
              title: 'Class C — Small Organizations',
              meta: 'Leading bits: 110 · Range: 192–223 · Prefix: /24',
              summary:
                'Class C addresses start with leading bits **`110`** (first octet `192–223`) and use a **24-bit network prefix (`/24`)**.',
              points: [
                'It creates $2^{21} = 2{,}097{,}152$ networks, but each network gets only **$2^8 = 256$** addresses—which proved too small for many growing enterprises, pushing them into taking oversized Class B blocks instead.',
              ],
            },
            {
              badge: 'Class D',
              title: 'Class D — Multicast Addresses',
              meta: 'Leading bits: 1110 · Range: 224–239',
              points: [
                'Class D addresses begin with **`1110`** (first octet `224–239`) and are not split into network and host parts; the entire block is used for **multicast** group delivery.',
              ],
            },
            {
              badge: 'Class E',
              title: 'Class E — Reserved / Experimental',
              meta: 'Leading bits: 1111 · Range: 240–255',
              points: [
                'Class E addresses begin with **`1111`** (first octet `240–255`) and were kept reserved for future or experimental use—effectively wasting an entire 1/16th of the IPv4 address space.',
              ],
            },
          ],
        },
        {
          heading: '2. Classless Addressing (CIDR), Block Allocation, Subnetting & Special Blocks',
          bullets: [
            '**CIDR (Classless Interdomain Routing — 1996)**: Removes fixed classes; uses variable-length prefix `/n` ($0 \\le n \\le 32$). Larger $n \\implies$ smaller network.',
            '**Extracting Block Info**: (1) Total addresses **$N = 2^{32-n} = \\text{NOT}(\\text{mask}) + 1$**; (2) **First (Network) Address** = keep $n$ bits, set $(32-n)$ bits to `0` = `Address AND Mask`; (3) **Last Address** = keep $n$ bits, set $(32-n)$ bits to `1` = `Address OR (NOT Mask)`.',
            '**ICANN Block Allocation Rules**: (1) Requested block size $N$ MUST be a **power of 2** ($n = 32 - \\log_2 N$); (2) Block must be contiguous and **First Address must be divisible by $N$** (e.g., requesting 1000 addresses grants $1024 \\implies /22$, such as `18.14.12.0/22`).',
            '**Subnetting (VLSM) Rule**: To guarantee divisibility, **ALWAYS assign the LARGEST subblock first** and work down to the smallest! **Address Aggregation (Route Summarization)** combines contiguous blocks into a larger parent block to shrink ISP routing tables.',
            '**Five Special IPv4 Blocks**: (1) **This-host**: `0.0.0.0/32` (unknown source during DHCP); (2) **Limited-broadcast**: `255.255.255.255/32` (blocked by routers, stays in local LAN); (3) **Loopback**: `127.0.0.0/8` (never leaves host; software testing); (4) **Private Addresses**: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`; (5) **Multicast**: `224.0.0.0/4`.',
          ],
          diagrams: [
            {
              id: 'fig-18-23-cidr',
              figureCode: 'Figure 18.23',
              title: 'VLSM CIDR Subnetting Allocation Bar (Example 18.5: 14.24.74.0/24)',
              marksHint: 'High-Yield 6M Diagram',
              examChecklist: [
                'Bar splitting 14.24.74.0/24 (256) into /25 (128), /26 (64), /28 (16), + 48 Unused',
                'Note divisibility rule: allocate largest subblock first',
              ],
            },
          ],
        },
        {
          heading: '3. Dynamic Host Configuration Protocol — DHCP (Figures 18.25 & 18.27)',
          bullets: [
            '**Plug-and-Play Application-Layer Protocol** (Client-Server over UDP) automatically assigning 4 parameters: (1) Host IP address, (2) Network prefix/mask, (3) Default router IP, (4) DNS name server IP. Supports permanent or temporary on-demand leases (e.g., 1000 ISP IPs serving 4000 households).',
            '**Message Format (Figure 18.25)**: Includes 64-byte **Options** field starting with **Magic Cookie `99.130.83.99`** followed by 60 bytes of `(Tag 1B, Length 1B, Value)` — **Tag 53** identifies the 8 DHCP message types.',
            '**Four-Step DORA Exchange (Figure 18.27)**: (1) **`DHCPDISCOVER`** (Client → Broadcast `255.255.255.255`, src `0.0.0.0`, UDP `68 → 67`, random Transaction ID); (2) **`DHCPOFFER`** (Server → Broadcast, UDP `67 → 68`, offers `Your IP` + `Lease Time`); (3) **`DHCPREQUEST`** (Client → Broadcast, UDP `68 → 67`, accepts best offer so other servers know); (4) **`DHCPACK`** (or `DHCPNACK`) (Server → Broadcast, confirms lease).',
            '**Why Two Well-Known Ports (`67` Server & `68` Client)?**: Because server replies are **broadcast**! If the client used a random ephemeral port (e.g., `56017`), another host running another client (e.g., DAYTIME) on `56017` would receive the broadcast and crash/get confused. Simultaneous DHCP clients are distinguished by their **Transaction ID**. Uses **UDP checksum + randomized retransmission timers** for error control, and can reference a boot filename fetched via FTP/TFTP.',
            '**DHCP Client State Machine (6 States)**: `INIT` → (Offer) → `SELECTING` → (Request) → `REQUESTING` → (ACK) → `BOUND` (active use) → at **50% lease expired** → `RENEWING` (ACK returns to `BOUND`) → at **75% lease expired** → `REBINDING` (ACK returns to `BOUND`, NACK/expiry resets to `INIT`).',
          ],
          diagrams: [
            {
              id: 'fig-18-27-dhcp',
              figureCode: 'Figures 18.25 & 18.27',
              title: 'DHCP Four-Step DORA Exchange (UDP Ports 68 ↔ 67) & 6-State Client FSM',
              marksHint: 'Guaranteed 8M Q',
              examChecklist: [
                'Show Src/Dst IPs (0.0.0.0 → 255.255.255.255) and UDP Ports (68→67, 67→68)',
                'Include 6-state FSM: INIT → SELECTING → REQUESTING → BOUND → 50% RENEWING → 75% REBINDING',
              ],
            },
          ],
        },
        {
          heading: '4. Network Address Translation — NAT (Figures 18.30, 18.31 & Table 18.1)',
          bullets: [
            'Allows an organization to use **private IP addresses** internally and **one or more global IP addresses** externally via a single **NAT-capable router** (hiding internal topology).',
            '**Address Translation**: Outgoing packets have **Source IP** replaced with NAT Router’s Global IP; incoming replies have **Destination IP** replaced with the internal host’s Private IP using a **Translation Table**.',
            '**Three Levels of Translation Table**: (1) **One Global IP (2-column table: Private IP, External IP)** — restricts site so only ONE internal host can talk to a given external host at a time. (2) **Pool of Global IPs** (e.g., 4 global IPs `200.24.5.8–.11`) — allows 4 hosts to access same external host, still cannot multiplex ports cleanly. (3) **Both IP + Port Addresses (PAT / NAPT — 5-Column Table 18.1)**: `Private IP | Private Port | External IP | External Port | Transport Protocol (TCP/UDP)` — enables true **many-to-many** simultaneous connections (e.g., `172.18.3.1:1400` and `172.18.3.2:1401` both accessing HTTP port `80` on `25.8.3.2`)!',
          ],
          diagrams: [
            {
              id: 'fig-18-31-nat',
              figureCode: 'Figure 18.31 & Table 18.1',
              title: 'NAT Router Address Translation & Five-Column PAT Translation Table',
              marksHint: 'High-Yield 6M–8M Q',
              examChecklist: [
                'Show Outgoing Source IP swapped (172.18.3.1 → 200.24.5.8) and Incoming Dest IP swapped back',
                'Draw 5-column Table 18.1: Private IP | Private Port | External IP | External Port | Protocol',
              ],
            },
          ],
        },
      ],
      numericals: [
        {
          id: 'm4-num-3',
          title: 'Extracting CIDR Block Info via Mask (Examples 18.1 & 18.2 — Slides 120–122)',
          problem: 'Given the classless address `167.199.170.82/27`, find the address mask, number of addresses, first (network) address, and last address.',
          steps: [
            { text: 'Prefix length $n = 27 \\implies$ host bits $32 - 27 = 5$. Number of addresses:', latex: 'N = 2^{32-27} = 2^5 = 32\\text{ addresses}' },
            { text: 'Address Mask (27 ones followed by 5 zeros): `11111111.11111111.11111111.11100000` = **`255.255.255.224`** *(Note: Slide 122 had a typo printing 256.256.256.224 and .255; write the mathematically exact values below!)*.' },
            { text: 'Last octet `82` in binary = `01010010`. Keep top 3 bits (`010`), set bottom 5 bits to `0` → `01000000` = **64**; set bottom 5 bits to `1` → `01011111` = **95**.' },
            { text: 'First Address = `167.199.170.64/27`; Last Address = `167.199.170.95/27`.' },
          ],
          answer: 'N = 32 · Mask = 255.255.255.224 · First = 167.199.170.64/27 · Last = 167.199.170.95/27',
        },
        {
          id: 'm4-num-4',
          title: 'Designing Variable-Length Subnets — VLSM (Example 18.5 — Slide 127)',
          problem: 'An organization is granted block `14.24.74.0/24` and needs 3 subnets of **10**, **60**, and **120** addresses. Design the subblocks.',
          steps: [
            { text: 'Total block size = $2^{32-24} = 256$ addresses (`14.24.74.0` to `14.24.74.255`). **Always allocate largest first!**' },
            { text: '**Subnet 1 (needs 120 → allocate 128 = $2^7$)**: $n_1 = 32 - 7 = 25$. Range: **`14.24.74.0/25` to `14.24.74.127/25`**.' },
            { text: '**Subnet 2 (needs 60 → allocate 64 = $2^6$)**: $n_2 = 32 - 6 = 26$. Range: **`14.24.74.128/26` to `14.24.74.191/26`**.' },
            { text: '**Subnet 3 (needs 10 → allocate 16 = $2^4$)**: $n_3 = 32 - 4 = 28$. Range: **`14.24.74.192/28` to `14.24.74.207/28`**.' },
            { text: 'Total allocated = $128 + 64 + 16 = 208$ addresses; remaining **48 addresses** (`14.24.74.208–.255`) stay unused for future growth.' },
          ],
          answer: '14.24.74.0/25 (128), 14.24.74.128/26 (64), 14.24.74.192/28 (16) + 48 unused',
        },
      ],
      examQuestions: [
        'Explain Pure ALOHA, Slotted ALOHA, CSMA/CD, and CSMA/CA with flowcharts, vulnerable times, and throughput formulas. (10 Marks)',
        'Explain PPP Frame Format and its six Transition Phases with neat diagrams. (8 Marks)',
        'Explain DHCP operation (DORA), why it uses ports 67 and 68, and its client state machine. (8 Marks)',
        'Explain NAT and how a 5-column IP+Port translation table resolves ambiguity for multiple internal hosts. (6 Marks)',
      ],
    },
  ],
};
