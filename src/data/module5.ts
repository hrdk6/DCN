import { ModuleMeta } from '../types';

export const module5: ModuleMeta = {
  id: 5,
  roman: 'Module V',
  title: 'Wireless WANs, Network Layer Protocols & Next-Gen IPv6',
  subtitle: 'WiMAX (802.16), Cellular Telephony, Satellites (GEO/MEO/LEO), IPv4, ICMPv4, Mobile IP, IPv6, ICMPv6 & Transitions',
  hours: '08 Hours',
  textbookChapters: 'Forouzan 5E: Ch. 16.1–16.2, Ch. 19 (IP/ICMPv4/Mobile IP), Ch. 22 (IPv6)',
  accentHex: '#0F766E',
  topics: [
    {
      id: 'm5-wireless-sat',
      moduleId: 5,
      title: '5.1 Other Wireless Networks: WiMAX, Cellular Telephony & Satellite Networks',
      syllabusRef: 'Ch. 16.1–16.2 · Attached: Module 5 (1).pdf (Slides 16.1–16.21, 16.98–16.127)',
      summary:
        'WiMAX (IEEE 802.16 Fixed & Mobile, frames), Cellular Telephony (cells, BS/MSC, frequency reuse N=4/N=7, call setup/paging, hard vs soft handoff, roaming), and Satellite Networks (Kepler’s law, bands, GEO, MEO GPS trilateration, LEO Iridium/Teledesic).',
      blocks: [
        {
          heading: '1. WiMAX — Worldwide Interoperability for Microwave Access (IEEE 802.16)',
          bullets: [
            'Provides **"last-mile" broadband wireless Internet access** where wired access is unavailable/expensive or for mobile users.',
            '**Fixed WiMAX (Figure 16.1)**: Base Station (BS) uses omnidirectional, sector, or panel antennas with a **beamsteering Adaptive Antenna System (AAS)** that focuses radio energy directly toward each fixed subscriber station (FSub) during transmit/receive.',
            '**Mobile WiMAX**: Same architecture for moving subscribers, adding cellular issues like **roaming** and handoff.',
            '**Layers (Figure 16.3)**: Data-Link splits into **Service Specific Convergence**, **MAC**, and **Security** sublayers; Physical splits into **Transmission Convergence** and **Physical Medium Dependent** sublayers.',
            '**Access Method & Frames (Figures 16.4 & 16.5)**: Uses **Reservation (scheduling)** — both BS and subscribers reserve slots before transmitting. Two MAC frame types (both start with a **6-byte generic header**): **Generic Frame** (payload up to 2038 bytes + 4-byte CRC) and **Control Frame** (connection setup only). Physical layer splits into **Downstream Subframe** (`DR, UR, D1..Dn`) and **Upstream Subframe** (`C, CR, U1..Un`).',
          ],
          diagrams: [
            {
              id: 'fig-16-4-wimax',
              figureCode: 'Figures 16.4 & 16.5',
              title: 'WiMAX (IEEE 802.16) MAC Generic/Control Frame & Physical Downstream/Upstream Subframes',
              marksHint: 'Common 4M–6M Q',
              examChecklist: [
                'WiMAX Generic Frame: 6-byte generic header (3B flags+len, 2B CID, 1B HCS) + Payload (up to 2038B) + 4B CRC',
                'Physical Layer: Downstream Subframe (DR, UR, D1..Dn) and Upstream Subframe (C, CR, U1..Un)',
              ],
            },
          ],
        },
        {
          heading: '2. Cellular Telephony (Figures 16.2 & 16.6)',
          bullets: [
            '**Architecture**: Service area divided into hexagonal **cells** (typical radius **1 to 12 miles**; smaller in high-density cities, low transmission power to prevent adjacent-cell interference). Each cell has a **Base Station (BS)** with antenna controlled by a computerized **Mobile Switching Center (MSC)** connecting BSs to the **PSTN (Telephone Central Office)** for call setup, tracking, and billing.',
            '**Frequency-Reuse Principle (Figure 16.2)**: Adjacent cells cannot share frequencies, so a cluster of **$N$ cells** (the **reuse factor**) assigns unique sets of frequencies and repeats across the region. For **$N = 4$**, **1 cell** separates reusing cells; for **$N = 7$**, **2 cells** separate reusing cells.',
            '**Transmitting (Outgoing Call)**: Caller dials 7/10 digits → MS scans strongest **setup channel** → sends number to BS → MSC → Central Office → if available, MSC assigns an unused **voice channel** → MS auto-tunes and call starts.',
            '**Receiving (Incoming Call)**: Central Office sends number to MSC → MSC locates MS by broadcasting query signals to every cell (**Paging**) → sends ringing signal → when answered, assigns voice channel.',
            '**Handoff & Roaming**: MSC monitors signal strength every few seconds; when MS crosses cell boundary, MSC transfers call to a stronger cell. **Hard Handoff** (*break-before-make*): early systems break old BS connection before connecting to new BS (rough transition). **Soft Handoff** (*make-before-break*): MS communicates with **two BSs simultaneously** before releasing the old one. **Roaming** extends coverage across neighboring providers via roaming agreements.',
          ],
          diagrams: [
            {
              id: 'fig-16-2-cellular',
              figureCode: 'Figures 16.2 & 16.6',
              title: 'Cellular Telephony Architecture (MS / BS / MSC / PSTN) & Frequency Reuse (N=4, N=7)',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Cellular System: MSs inside hexagonal Cell → BS → MSC ↔ PSTN (Telephone Central Office)',
                'Reuse Patterns: Draw hexagonal cluster for N=4 (1 separating cell) and N=7 (2 separating cells)',
              ],
            },
          ],
        },
        {
          heading: '3. Satellite Networks: Orbits, Kepler’s Law, GEO, MEO (GPS) & LEO',
          bullets: [
            'Nodes include artificial satellites (preferred over natural Moon because electronics regenerate signals and distance/delay is much smaller), Earth stations, and end-user terminals. Signals focus onto a ground **Footprint** (max power at center, drops toward threshold boundary). **Uplink** = Earth→Satellite; **Downlink** = Satellite→Earth.',
            '**Orbits (Figure 16.13)**: **Equatorial**, **Inclined**, or **Polar**. Period obeys **Kepler’s Law**: $\\text{Period} = C \\times \\text{distance}^{1.5}$, where $C \\approx 1/100$, distance from **Earth’s center** in km ($R_{\\text{Earth}} = 6{,}378\\text{ km}$), period in seconds.',
            '**GEO (Geostationary Earth Orbit — 35,786 km, Equatorial)**: Period = **24 hours** (stationary above one spot on Earth). Minimum of **3 GEO satellites spaced 120° apart** provide full global coverage (Figure 16.16).',
            '**MEO (Medium Earth Orbit — 5,000–15,000/18,000 km, between Lower & Upper Van Allen radiation belts)**: Example: **GPS (Global Positioning System)** by U.S. DoD — **24 satellites in 6 inclined orbits** at **~18,000 km** so **at least 4 satellites** are always visible anywhere on Earth (Figure 16.17). Uses **Trilateration** (3 distances → intersection of 3 spheres, Fig 16.18) via **one-way ranging**. Satellites use **atomic clocks**, while receivers use **quartz clocks** — the unknown clock offset produces a **Pseudorange** (solved using the 4th satellite!). Also used for **IS-95 base-station clock sync**.',
            '**LEO (Low Earth Orbit — 500–2,000 km, Polar, 90–120 min period, 20,000–25,000 km/h)**: Footprint diameter ~8,000 km, **RTT < 20 ms** (great for voice!). Constellation links (Figure 16.19): **ISL** (Intersatellite Link), **UML** (User Mobile Link), **GWL** (Gateway Link). Three categories: **Little LEOs** (`<1 GHz`, low-rate messaging), **Big LEOs** (`1–3 GHz`: **Globalstar** = 48 sats in 6 orbits @ 1400 km; **Iridium** = **66 sats in 6 orbits** [11/orbit, 32° spacing] @ **750 km**), and **Broadband LEOs** (**Teledesic** = **288 sats in 12 orbits** @ **1350 km** — *"Internet in the sky"*).',
          ],
          formulas: [
            { label: 'Kepler’s Law for Orbital Period', latex: '\\text{Period (s)} = C \\times (\\text{Altitude} + R_{\\text{Earth}})^{1.5}, \\qquad C \\approx \\frac{1}{100},\\; R_{\\text{Earth}} = 6{,}378\\text{ km}' },
          ],
          table: {
            title: 'Table 16.1 — Satellite Microwave Frequency Bands (Exact Slide 16.108 Table)',
            headers: ['Band', 'Downlink (GHz)', 'Uplink (GHz)', 'Bandwidth (MHz)'],
            rows: [
              ['L', '1.5', '1.6', '15'],
              ['S', '1.9', '2.2', '70'],
              ['C', '4.0', '6.0', '500'],
              ['Ku', '11.0', '14.0', '500'],
              ['Ka', '20.0', '30.0', '3500'],
            ],
          },
          diagrams: [
            {
              id: 'fig-16-satellites',
              figureCode: 'Figures 16.15, 16.16, 16.18 & 16.19',
              title: 'Satellite Altitudes (Van Allen Belts), 3-Sat GEO Coverage, Trilateration & LEO Links (ISL/UML/GWL)',
              marksHint: 'High-Yield 8M–10M Q',
              examChecklist: [
                'Altitude Chart: Earth → LEO (500–2000 km) → Lower Van Allen → MEO (5000–15000 km) → Upper Van Allen → GEO (35,786 km)',
                'GEO: North-pole top view with 3 satellites 120° apart covering entire globe',
                'LEO: Two satellites connected via ISL, reaching mobile phones via UML and ground gateways via GWL',
              ],
            },
          ],
        },
      ],
      labId: 'wireless-satellite',
      numericals: [
        {
          id: 'm5-num-1',
          title: 'Kepler’s Law — Moon & Geosynchronous Satellite Periods (Examples 16.1 & 16.2)',
          problem: 'Using Kepler’s law ($C=1/100, R_{\\text{Earth}} = 6{,}378\\text{ km}$), calculate the orbital period of (a) the Moon at $384{,}000\\text{ km}$ altitude, and (b) a GEO satellite at $35{,}786\\text{ km}$ altitude.',
          steps: [
            { text: '(a) Moon distance from Earth center = $384{,}000 + 6{,}378 = 390{,}378\\text{ km}$:', latex: '\\text{Period} = \\frac{1}{100}(384{,}000 + 6{,}378)^{1.5} = 2{,}439{,}090\\text{ s} \\approx 28.2\\text{ days (1 month)}' },
            { text: '(b) GEO satellite distance = $35{,}786 + 6{,}378 = 42{,}164\\text{ km}$:', latex: '\\text{Period} = \\frac{1}{100}(35{,}786 + 6{,}378)^{1.5} = 86{,}579\\text{ s} \\approx 24\\text{ hours (geosynchronous!)}' },
          ],
          answer: '(a) 2,439,090 s (≈ 1 month) · (b) 86,579 s (= 24 hours)',
        },
      ],
    },
    {
      id: 'm5-ip-icmp-mobile',
      moduleId: 5,
      title: '5.2 Network Layer Protocols: IPv4, ICMPv4 & Mobile IP',
      syllabusRef: 'Forouzan Ch. 19 · Attached: Module 5 (1).pdf (Slides 16.22–16.62)',
      summary:
        'IPv4 datagram header fields, fragmentation/MTU/offset calculations, IPv4 options & IPSec security, ICMPv4 error/query messages (Ping & Traceroute), and Mobile IP (Agents, 3 Phases, Double Crossing & Triangle Routing).',
      blocks: [
        {
          heading: '1. IPv4 Datagram Format, Fragmentation, Options & IPSec (Figures 19.2–19.6)',
          bullets: [
            '**IPv4 Header (20–60 bytes)**: `VER` (4b, `0100` = 4), `HLEN` (4b, header length in **4-byte words**: min `5` = 20B, max `15` = 60B), `Service Type` (8b), `Total Length` (16b, max `65,535` bytes = header + payload), `Identification` (16b), `Flags` (3b: Reserved `0`, `D` Don’t Fragment, `M` More Fragments), `Fragmentation Offset` (13b, position of first data byte divided by **8**), `TTL` (8b), `Protocol` (8b: **ICMP=`1`, IGMP=`2`, TCP=`6`, UDP=`17`, OSPF=`89`**), `Header Checksum` (16b), `Source IP` (32b), `Destination IP` (32b), `Options + Padding` (0–40 bytes).',
            '**Fragmentation & MTU**: Each physical link has a **Maximum Transfer Unit (MTU)**. Any router or source host can fragment a datagram if size > MTU; **reassembly is performed ONLY by the final destination host**. Every fragment except the last has `M = 1`; the last (or unfragmented) packet has `M = 0`.',
            '**IPv4 Options (max 40 bytes)**: **2 Single-Byte Options**: `No Operation` (1B filler between options) and `End of Option` (1B padding at end). **4 Multiple-Byte Options**: `Record Route` (records up to **9 router IPs**), `Strict Source Route` (sender dictates exact router sequence), `Loose Source Route` (must visit listed routers, may visit others), `Timestamp` (records router processing time in ms from midnight).',
            '**IPv4 Security Threats & IPSec**: (1) **Packet Sniffing** (passive copy → stopped by **Packet Encryption**); (2) **Packet Modification** (active tampering → stopped by **Data Integrity**); (3) **IP Spoofing** (forged source IP → stopped by **Origin Authentication**). **IPSec** adds a connection-oriented security layer with agreed **Algorithms & Keys**, Encryption, Data Integrity, and Origin Authentication.',
          ],
          diagrams: [
            {
              id: 'fig-19-2-ipv4',
              figureCode: 'Figures 19.2 & 19.6',
              title: 'IPv4 20–60 Byte Datagram Header & Fragmentation Offset Example',
              marksHint: 'Guaranteed 10M Exam Q',
              examChecklist: [
                'IPv4 Header: 5 rows of 32 bits (20B base) + Options (0–40B): VER(4)|HLEN(4)|Service(8)|TotalLen(16), ID(16)|Flags(3: 0,D,M)|Offset(13), TTL(8)|Proto(8)|Checksum(16), SrcIP(32), DstIP(32)',
                'Fragmentation Example: 4000B payload split into 0–1399 (Offset=0), 1400–2799 (Offset=175), 2800–3999 (Offset=350)',
              ],
            },
          ],
        },
        {
          heading: '2. ICMPv4 — Error Reporting, Queries, Ping & Traceroute (Figure 19.8)',
          bullets: [
            'Compensates for IPv4’s lack of error reporting and diagnostic queries. Encapsulated inside IPv4 with **`Protocol = 1`**.',
            '**Four Strict Rules — NO ICMP Error Generated For**: (1) A datagram carrying an ICMP error message; (2) Any fragmented datagram that is **not the first fragment**; (3) A datagram with a **multicast** address; (4) A datagram with a **special address** (`127.0.0.0` or `0.0.0.0`).',
            '**Five Error-Reporting Messages**: **Destination Unreachable (`Type 3`, codes 0–15)**; **Source Quench (`Type 4`, congestion slow-down)**; **Redirection (`Type 5`, informs host of better default router)**; **Time Exceeded (`Type 11`, code 0 = TTL reached 0, code 1 = fragment reassembly timeout)**; **Parameter Problem (`Type 12`, code 0 = header error, code 1 = missing/unreadable option)**.',
            '**Query Messages (Pairs)**: **Echo Request (`Type 8`) & Echo Reply (`Type 0`)** (tests liveliness); **Timestamp Request (`Type 13`) & Timestamp Reply (`Type 14`)** (32-bit send/receive/reply universal timestamps to compute one-way delay, RTT, and clock sync).',
            '**Debugging Tools**: **Ping** uses ICMP Echo Request/Reply with incrementing sequence numbers and embedded departure timestamps to compute **RTT**. **Traceroute / Tracert** (client-only app, max 30 hops) sends **UDP packets to an intentionally unavailable port** with TTL = `1, 2, ..., n+1`; the $n$ routers drop packets and return **Time Exceeded**, and the destination returns **Destination Unreachable (port unreachable)**, revealing every hop along the path!',
          ],
          diagrams: [
            {
              id: 'fig-19-8-icmpv4',
              figureCode: 'Figure 19.8',
              title: 'ICMPv4 General Message Format, Error Types (3, 4, 5, 11, 12) & Queries',
              marksHint: 'Common 6M Diagram',
              examChecklist: [
                'Header: 8-bit Type | 8-bit Code | 16-bit Checksum | Rest of Header (or ID+Seq for Query) | Data',
                'List 5 error types (3, 4, 5, 11, 12) and query pairs (Echo 8/0, Timestamp 13/14)',
              ],
            },
          ],
        },
        {
          heading: '3. Mobile IP (Figures 19.14–19.19 & Table 19.1)',
          bullets: [
            '**Problem with Changing IP via DHCP**: (1) Config files must change; (2) Computer needs reboot; (3) Global DNS tables must update; (4) Active TCP/IP connections break because IP+Port must remain constant.',
            '**Dual Addressing & Agents**: Mobile Host keeps its permanent **Home Address** (known to Internet) AND gets a temporary **Care-of Address** when visiting a foreign network. **Home Agent (HA)** (router on home network) intercepts packets for the mobile host and tunnels them to the **Foreign Agent (FA)** (router on foreign network), which delivers them to the mobile host. If mobile host acts as its own FA via DHCP, its address is a **Collocated Care-of Address**.',
            '**Three Phases (Figure 19.14)**: (1) **Agent Discovery**: Mobile host receives **Agent Advertisement** (ICMP extension `Type = 16`, `Length`, `Seq No`, `Lifetime` [all 1s = infinite], `8-bit Code flags` — Table 19.1: Bit 0 Reg required, Bit 1 Busy, Bit 2 Home Agent, Bit 3 Foreign Agent, Bit 4 Minimal encap, Bit 5 GRE, Bit 6 Header comp, Bit 7 Unused) or sends **Agent Solicitation**. (2) **Registration**: Mobile host sends **Registration Request** (via FA to HA) and receives **Registration Reply** binding Care-of Address to Home Address. (3) **Data Transfer**: Remote Host → HA (using Home Addr) → **Tunneled** HA to FA (using Care-of Addr) → FA decapsulates & delivers to Mobile Host. Replies go directly Mobile Host → Remote Host!',
            '**Two Inefficiencies**: (1) **Double Crossing / 2X (Severe — Figure 19.19)**: Remote host is on the **same foreign network** as mobile host, yet packets from Remote → Mobile still cross the Internet twice (to Home Agent and right back!). (2) **Triangle / Dog-Leg Routing (Moderate)**: Remote host on a third network routes Remote → HA → FA → Mobile (two legs of triangle), while Mobile → Remote goes direct.',
          ],
          diagrams: [
            {
              id: 'fig-19-mobileip',
              figureCode: 'Figures 19.14 & 19.19',
              title: 'Mobile IP Three Phases (Discovery, Registration, Data Transfer) & Double Crossing',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Draw 5 vertical lifelines: MH at Home, Home Agent, Foreign Agent, MH after Move, Remote Host',
                'Show Phase 1 (Solicitation/Advertisement), Phase 2 (Reg Request/Reply), Phase 3 (Data Transfer via HA→FA tunnel)',
                'Double Crossing: Remote Host & Mobile Host in same Foreign Network yet packet goes Foreign → Home Agent → Foreign!',
              ],
            },
          ],
        },
      ],
      numericals: [
        {
          id: 'm5-num-2',
          title: 'IPv4 Header & Fragmentation Problems (Examples 19.1–19.3 & 19.6–19.9)',
          problem: '(a) First 8 bits of IPv4 header are `(01000010)₂`: why discarded? (b) `HLEN = (1000)₂`: how many option bytes? (c) `HLEN = 5`, `Total Length = (0028)₁₆`: how many data bytes? (d) `M = 0` vs `M = 1, Offset = 0` vs `Offset = 100`: interpret fragments.',
          steps: [
            { text: '(a) Left 4 bits `0100` = Version 4 (valid); next 4 bits `0010` = HLEN 2 $\\implies 2 \\times 4 = 8\\text{ bytes} < 20\\text{ bytes minimum}$ → corrupted, discarded!' },
            { text: '(b) `HLEN = (1000)₂ = 8` $\\implies \\text{Header} = 8 \\times 4 = 32\\text{ bytes} \\implies \\text{Options} = 32 - 20 = 12\\text{ bytes}$.' },
            { text: '(c) `HLEN = 5` $\\implies 20\\text{ B header}$; `Total Length = (0028)₁₆ = 2×16 + 8 = 40 B` $\\implies \\text{Data} = 40 - 20 = 20\\text{ bytes}$.' },
            { text: '(d) `M = 0`: last fragment (or unfragmented); `M = 1, Offset = 0`: **first fragment**; `Offset = 100`: first data byte = $100 \\times 8 = \\mathbf{800}$ (last byte unknown without data length).' },
          ],
          answer: '(a) HLEN=8B < 20B · (b) 12B options · (c) 20B data · (d) Last / First / Byte 800',
        },
      ],
    },
    {
      id: 'm5-ipv6',
      moduleId: 5,
      title: '5.3 Next Generation IP: IPv6 Addressing, Protocol, ICMPv6 & Transition Strategies',
      syllabusRef: 'Forouzan Ch. 22 · Attached: Module 5 (1).pdf (Slides 16.63–16.97)',
      summary:
        '128-bit IPv6 address notation/abbreviation, Unicast/Anycast/Multicast, EUI-64 & Autoconfiguration, fixed 40-byte IPv6 header & Extension Headers, ICMPv6 (combining ICMP+ARP+IGMP), and the 3 IPv4→IPv6 transition strategies.',
      blocks: [
        {
          heading: '1. IPv6 Addressing, Abbreviation & Address Types (Table 22.1, Figures 22.1–22.5)',
          bullets: [
            '**Length & Space**: **128 bits (16 bytes)** — 4× IPv4 length. Space = **$2^{128} \\approx 3.4 \\times 10^{38}$** ($2^{96}$ times IPv4 — depletion impossible!). Written in **colon-hexadecimal** (8 groups of 4 hex digits).',
            '**Abbreviation Rules**: (1) Omit **leading zeros** inside any 16-bit group (`0074→74`, `000F→F`, `0000→0`; trailing zeros like `3210` CANNOT be dropped). (2) **Zero Compression**: Replace consecutive all-zero groups with **`::`** — allowed **ONLY ONCE per address**! **Mixed Notation** embeds IPv4 in rightmost 32 bits (e.g., `::130.24.24.18`). Supports **CIDR slash notation** (`FDEC::BBFF:0:FFFF/60`).',
            '**Three Address Types** (*IPv6 has NO Broadcast — treated as special Multicast!*): (1) **Unicast** (single interface); (2) **Anycast** (group sharing one address from unicast block; packet delivered to **ONLY ONE — the nearest/most reachable** member); (3) **Multicast** (group block `FF00::/8`; **every** member receives a copy).',
            '**Global Unicast Structure (Figure 22.1)**: `48-bit Global Routing Prefix` + `16-bit Subnet ID` + `64-bit Interface ID`. **Ethernet MAC → EUI-64 Interface ID (Figure 22.3)**: Split 48-bit MAC in half, insert 16 bits `FFFE` (`11111111 11111110`) in the middle (and invert 7th bit).',
            '**Autoconfiguration & Renumbering**: Host forms **Link-Local Address** (`FE80::/10` + 54 zeros + 64-bit Interface ID) → verifies uniqueness via **Neighbor Solicitation / Advertisement** → sends **Router Solicitation** to get Global Prefix via **Router Advertisement**. **Renumbering** lets routers advertise a new ISP prefix alongside the old prefix seamlessly during ISP switches.',
          ],
          table: {
            title: 'Table 22.1 — Prefixes for Assigned IPv6 Addresses (Slide 16.68)',
            headers: ['Block Prefix (Binary)', 'CIDR', 'Block Assignment', 'Fraction of Space'],
            rows: [
              ['`0000 0000`', '`0000::/8`', 'Special addresses (Unspecified `::/128`, Loopback `::1/128`, Compatible, Mapped `::FFFF/96`)', '1/256'],
              ['`001`', '`2000::/3`', 'Global unicast addresses', '1/8'],
              ['`1111 110`', '`FC00::/7`', 'Unique local unicast', '1/128'],
              ['`1111 1110 10`', '`FE80::/10`', 'Link local addresses', '1/1024'],
              ['`1111 1111`', '`FF00::/8`', 'Multicast addresses', '1/256'],
            ],
          },
        },
        {
          heading: '2. The IPv6 Protocol & Extension Headers (Figures 22.6–22.8)',
          bullets: [
            '**Five Major Advantages**: (1) **Better fixed 40-byte base header** (options moved to chained **Extension Headers** so routers don’t inspect them → faster routing); (2) **New options**; (3) **Allowance for future extension**; (4) **Resource allocation** (replaces ToS with **Traffic Class** 8b + **Flow Label** 20b for real-time audio/video); (5) **Built-in Security** (Authentication Header `AH` & `ESP`).',
            '**Base Header Fields (40 bytes fixed)**: `Version` (4b = 6), `Traffic Class` (8b), `Flow Label` (20b), `Payload Length` (16b, up to 65,535B), `Next Header` (8b: `00` Hop-by-Hop, `02/58` ICMPv6, `06` TCP, `17` UDP, `43` Source Routing, `44` Fragmentation, `50` ESP, `51` AH, `59` Null, `60` Destination), `Hop Limit` (8b, replaces TTL), `Source Address` (128b / 16B), `Destination Address` (128b / 16B). *Notice: NO Header Checksum and NO Fragmentation fields in base header!*',
            '**IPv4 Options vs IPv6 Extension Headers (Slide 16.81 — 7 Exact Differences)**: (1) NOP & End-of-Option → `Pad1` & `PadN`; (2) Record Route → removed; (3) Timestamp → removed; (4) Source Route → `Source Routing` extension header; (5) Fragmentation fields → moved to `Fragmentation` extension header; (6) `Authentication (AH)` is new; (7) `Encrypted Security Payload (ESP)` is new.',
          ],
          diagrams: [
            {
              id: 'fig-22-6-ipv6',
              figureCode: 'Figures 22.6 & 22.7',
              title: 'IPv6 Fixed 40-Byte Base Header & Chained Extension Headers',
              marksHint: 'Guaranteed 10M Exam Q',
              examChecklist: [
                'IPv6 Base Header (40B): Version(4)|Traffic Class(8)|Flow Label(20), Payload Len(16)|Next Header(8)|Hop Limit(8), Source IPv6(128b), Dest IPv6(128b)',
                'Extension Chaining: Base Header Next Header → Ext Header 1 → Ext Header 2 → Upper-layer Data',
              ],
            },
          ],
        },
        {
          heading: '3. The ICMPv6 Protocol (Figure 22.10)',
          bullets: [
            'Combines three IPv4 protocols — **ICMPv4 + ARP + IGMP** — into a **single protocol (ICMPv6)** across 4 categories:',
            '**1. Error-Reporting (4 types)**: **Destination Unreachable**; **Packet-Too-Big** (*CRITICAL: IPv6 routers NEVER fragment! If packet > MTU, router drops it and sends Packet-Too-Big to source*); **Time Exceeded** (`Type = 3`, Hop Limit = 0 or reassembly timeout); **Parameter Problem**. (*Redirection moved to Neighbor Discovery!*).',
            '**2. Informational**: **Echo Request** and **Echo Reply** (same concept as ICMPv4).',
            '**3. Neighbor Discovery (ND & IND Protocols)**: Replaces ARP! Includes **Router Solicitation / Advertisement** (find forwarding routers), **Neighbor Solicitation / Advertisement** (find neighbor’s link-layer MAC), **Redirection**, and **Inverse Neighbor Solicitation / Advertisement** (IND: find neighbor’s IPv6 from its MAC!).',
            '**4. Group Membership (MLD Protocol)**: Replaces IGMP for multicast group management.',
          ],
          diagrams: [
            {
              id: 'fig-22-10-icmpv6',
              figureCode: 'Figure 22.10',
              title: 'ICMPv6 Four Message Categories (Unifying ICMPv4 + ARP + IGMP)',
              marksHint: 'Common 6M Diagram',
              examChecklist: [
                'Show 4 branches: Error-Reporting (incl. Packet-Too-Big), Informational (Echo), Neighbor Discovery (replaces ARP), Group Membership MLD (replaces IGMP)',
              ],
            },
          ],
        },
        {
          heading: '4. Three Transition Strategies from IPv4 to IPv6 (Figures 22.12 & 22.13)',
          items: [
            {
              badge: '1',
              title: 'Dual Stack',
              meta: 'Simultaneous IPv4 & IPv6 Stacks',
              summary:
                'Used during early migration before the Internet fully switches over, so a host can talk to both older IPv4 systems and newer IPv6 systems seamlessly.',
              points: [
                'Every dual-stack computer runs **both the IPv4 and IPv6 protocol stacks at the same time**. Before sending data, it queries DNS: if DNS returns an **IPv4** address, it sends an IPv4 packet; if DNS returns an **IPv6** address, it sends an IPv6 packet.',
              ],
            },
            {
              badge: '2',
              title: 'Tunneling (Figure 22.12)',
              meta: 'IPv6 Wrapped Inside IPv4 · Protocol = 41',
              summary:
                'Used when two **IPv6** computers want to communicate with each other, but the packet must cross an intermediate **IPv4-only** region in between.',
              points: [
                'At the router entering the IPv4 region, the entire **IPv6 packet is encapsulated as the data payload inside a regular IPv4 packet**—with the IPv4 header field set to **`Protocol = 41`** to mark that an IPv6 packet is hidden inside.',
                'When that packet leaves the IPv4 region, the exit router strips off the outer IPv4 header and delivers the original untouched IPv6 packet to the destination.',
              ],
            },
            {
              badge: '3',
              title: 'Header Translation (Figure 22.13)',
              meta: 'Direct IPv6 → IPv4 Header Conversion',
              summary:
                'Used when most of the Internet has migrated to IPv6 and the sender uses IPv6, but the final receiver **only understands IPv4** (so tunneling will not work because the receiver cannot read IPv6).',
              points: [
                'A gateway router directly **rewrites the entire IPv6 header into an IPv4 header**—mapping the source/destination addresses, dropping the IPv6 Flow Label, converting Hop Limit into TTL, and computing an IPv4 header checksum.',
              ],
            },
          ],
          diagrams: [
            {
              id: 'fig-22-12-transition',
              figureCode: 'Figures 22.12 & 22.13',
              title: 'IPv4 to IPv6 Transition Strategies: Dual Stack, Tunneling (Proto=41) & Header Translation',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Tunneling: IPv6 Host → [IPv6|Payload] → Tunnel Router wraps [IPv4 (Proto=41)|IPv6|Payload] through IPv4 region → Unwraps',
                'Header Translation: IPv6 Host → [IPv6|Payload] → Translator swaps to [IPv4|Payload] → IPv4 Host',
              ],
            },
          ],
        },
      ],
      examQuestions: [
        'Explain Cellular Telephony architecture, Frequency Reuse (N=4 and N=7), and Hard vs Soft Handoff. (8 Marks)',
        'Compare GEO, MEO (GPS Trilateration), and LEO (Iridium/Teledesic) satellite systems with diagrams and Kepler’s Law. (10 Marks)',
        'Draw the neat IPv4 and IPv6 packet headers and compare their fields and options/extension headers. (10 Marks)',
        'Explain Mobile IP three phases, Double Crossing, and Triangle Routing. (8 Marks)',
        'Explain ICMPv6 categories and the three transition strategies from IPv4 to IPv6 with diagrams. (8 Marks)',
      ],
    },
  ],
};
