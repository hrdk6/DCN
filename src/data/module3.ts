import { ModuleMeta } from '../types';

export const module3: ModuleMeta = {
  id: 3,
  roman: 'Module III',
  title: 'Bandwidth Utilization, Switching & Error Control',
  subtitle: 'FDM, WDM, Sync & Statistical TDM, FHSS/DSSS Spread Spectrum, Circuit/Packet Switching, Block Coding, CRC & Checksum',
  hours: '08 Hours',
  textbookChapters: 'Forouzan 5E: Ch. 6.1–6.2, 8.1–8.3, 10.1–10.4',
  accentHex: '#4F46E5',
  topics: [
    {
      id: 'm3-multiplexing',
      moduleId: 3,
      title: '3.1 Bandwidth Utilization: Multiplexing (FDM, WDM, Synchronous & Statistical TDM)',
      syllabusRef: 'Ch. 6.1 · Attached: UNIT3 (1) (1) (1).pdf (Pages 1–59)',
      summary:
        'Sharing high-bandwidth links via MUX/DEMUX: Frequency-Division Multiplexing (analog hierarchy, guard bands, AM/FM/AMPS), Wavelength-Division Multiplexing (prisms), Synchronous TDM (interleaving, rate management, framing, T-1/DS hierarchy), and Statistical TDM.',
      keyDefinitions: [
        {
          term: 'Multiplexing (MUX / DEMUX)',
          definition:
            'The set of techniques allowing simultaneous transmission of multiple signals across a single high-bandwidth physical **link**. **MUX** combines $n$ input lines into 1 composite stream (many-to-one); **DEMUX** separates it back into $n$ output streams (one-to-many).',
        },
        {
          term: 'Link vs Channel',
          definition:
            'A **link** is the physical transmission path; a **channel** is the portion of a link carrying a transmission between a given pair of lines. One link carries $n$ channels.',
        },
      ],
      blocks: [
        {
          heading: '1. Frequency-Division Multiplexing (FDM — Analog Technique)',
          bullets: [
            'Applied when link bandwidth (in Hz) exceeds the combined bandwidths of all input signals. Each source modulates a different carrier frequency ($f_1, f_2, f_3$); modulated signals are combined into one composite signal.',
            '**Guard Bands**: Strips of unused bandwidth placed between adjacent channels to prevent signal overlapping/interference.',
            '**Demultiplexing Process**: Uses a bank of **bandpass filters** to decompose the composite signal into individual frequency ranges, then **demodulators** strip the carriers and shift signals back to baseband.',
            '**Digital Sources on FDM**: Digital signals can also be multiplexed with FDM by first modulating them into analog signals (e.g., QAM).',
            '**Analog Carrier Hierarchy (Telephone Companies — Figure 6.9)**: **Group** = 12 voice channels (4 kHz each) → **48 kHz**; **Supergroup** = 5 groups (60 channels) → **240 kHz**; **Master Group** = 10 supergroups (600 channels) → **2.52 MHz** (2.40 MHz + guard bands); **Jumbo Group** = 6 master groups (3,600 channels) → **16.984 MHz** (15.12 MHz + guard bands).',
            '**Real-World Applications**: **AM Radio** (`530–1700 kHz`, `10 kHz`/station), **FM Radio** (`88–108 MHz`, `200 kHz`/station), **Broadcast TV** (`6 MHz`/channel), **1G Cellular AMPS** (each user gets two `30 kHz` FM channels = `60 kHz` duplex for `3 kHz` voice; 25 MHz band yields 832 channels − 42 control = **790 voice channels**).',
          ],
          diagrams: [
            {
              id: 'fig-6-9-fdm',
              figureCode: 'Figure 6.9',
              title: 'FDM Analog Carrier System Hierarchy (Group → Supergroup → Master → Jumbo)',
              marksHint: 'Common 6M Diagram',
              examChecklist: [
                '12 voice channels (4 kHz each) → Group (48 kHz) → 5 Groups = Supergroup (240 kHz)',
                '10 Supergroups = Master (2.52 MHz) → 6 Masters = Jumbo (16.984 MHz, includes guard bands)',
              ],
            },
          ],
        },
        {
          heading: '2. Wavelength-Division Multiplexing (WDM — Optical Analog Technique)',
          bullets: [
            'Conceptually identical to FDM, but designed for **optical signals (very high frequencies / narrow light wavelengths $\\lambda_1, \\lambda_2, \\lambda_3$)** over high-capacity **fiber-optic cables**.',
            '**Prism Mechanism (Figure 6.11)**: A glass **prism** acts as the multiplexer combining narrow bands of light into a single composite beam on the fiber, and another prism acts as the demultiplexer splitting them back out at the receiver.',
          ],
          diagrams: [
            {
              id: 'fig-6-11-wdm',
              figureCode: 'Figure 6.11',
              title: 'Optical Prisms in Wavelength-Division Multiplexing (WDM)',
              marksHint: 'Common 4M Diagram',
              examChecklist: [
                'Draw λ₁, λ₂, λ₃ entering Multiplexer Prism → Fiber-optic cable (λ₁+λ₂+λ₃) → Demultiplexer Prism',
              ],
            },
          ],
        },
        {
          heading: '3. Synchronous Time-Division Multiplexing (TDM — Digital Technique)',
          bullets: [
            'Shares **time** instead of frequency. Digital data from $n$ sources are interleaved into **time slots** grouped into **frames** (1 complete cycle = $n$ slots, 1 dedicated per input line even if idle).',
            '**Interleaving (Figure 6.15)**: Visualized as two fast, synchronized rotating switches (MUX & DEMUX) rotating at the same speed in opposite directions.',
            '**Empty Slots Disadvantage**: If a source has nothing to send, its pre-allocated slot travels **empty**, wasting bandwidth.',
            '**Three Data Rate Management Strategies** (when input rates differ): (1) **Multilevel Multiplexing** (Fig 6.19: combine two 20-kbps lines into one 40-kbps line before multiplexing with three 40-kbps lines → 160 kbps); (2) **Multiple-Slot Allocation** (give a 50-kbps line 2 slots by demultiplexing it into two 25-kbps streams); (3) **Pulse Stuffing / Bit Padding** (when rates aren’t integer multiples, e.g., 46 kbps stuffed with dummy bits up to 50 kbps).',
            '**Frame Synchronizing**: Adds **1 framing/synchronizing bit** per frame (alternating `0, 1, 0, 1...`) so the DEMUX stays aligned with input channels.',
            '**Digital Signal (DS) Hierarchy & T-Lines / E-Lines**: `DS-0` = 64 kbps (1 voice channel); `DS-1 / T-1` = 24 × 64 kbps + 8 kbps overhead = **1.544 Mbps** (T-1 frame = `24 × 8 + 1 = 193 bits` × 8000 frames/s); `DS-2 / T-2` = 96 ch = **6.312 Mbps**; `DS-3 / T-3` = 672 ch = **44.376 Mbps**; `DS-4 / T-4` = 4032 ch = **274.176 Mbps**. Europe uses **E-lines** (`E-1` = 2.048 Mbps, 30 voice + 2 control channels). **2G Cellular** applies 6-slot TDM per 30-kHz band (6× user capacity).',
          ],
          formulas: [
            { label: 'Synchronous TDM Relationships (n equal-rate inputs)', latex: 'T_{\\text{in}} = \\frac{1}{R_{\\text{in}}}, \\quad T_{\\text{out}} = \\frac{T_{\\text{in}}}{n}, \\quad R_{\\text{out}} = n \\times R_{\\text{in}}, \\quad F_{\\text{frame}} = \\frac{R_{\\text{out}}}{\\text{bits/frame}}, \\quad T_{\\text{frame}} = T_{\\text{in unit}}' },
            { label: 'T-1 Line Capacity', latex: '\\text{T-1 Frame} = (24 \\times 8) + 1\\text{ sync bit} = 193\\text{ bits} \\implies 193 \\times 8000\\text{ frames/s} = 1.544\\text{ Mbps}' },
          ],
        },
        {
          heading: '4. Statistical Time-Division Multiplexing (Figure 6.26)',
          bullets: [
            'Statistical TDM solves Synchronous TDM’s wasted empty-slot problem by allocating time slots **dynamically on demand**—a slot is only given to an input line when it actually has data to send.',
            'Because not all devices transmit at the same instant, each frame has **fewer slots than input lines ($< n$)** and link capacity is sized to the **statistical average traffic** rather than the sum of all peak input rates, eliminating empty slots.',
            'Since slots are no longer tied to fixed positions, every slot must carry a short **destination address** ($\\log_2 N$ bits for $N$ output lines) right next to its data so the demultiplexer knows where to deliver it.',
            'To keep that address overhead small compared to actual data, each slot carries a larger block of bytes, and **no frame-level synchronization bit** is required.',
          ],
          table: {
            title: 'Synchronous TDM vs Statistical TDM (Exam Favorite 6M Comparison)',
            headers: ['Feature', 'Synchronous TDM', 'Statistical TDM'],
            rows: [
              ['Slot Allocation', 'Fixed / pre-assigned slot for every input in every frame', 'Dynamic round-robin allocation ONLY to active inputs with data'],
              ['Slots per Frame', 'Equal to number of input lines ($n$)', 'Fewer slots than input lines ($< n$); zero wasted empty slots'],
              ['Addressing', 'NOT needed (fixed slot position identifies channel)', 'Required inside every slot ($\\log_2 N$ bits for $N$ outputs)'],
              ['Slot Size', 'Can be as small as 1 bit or 1 character', 'Must carry a large block of bytes so address overhead stays low'],
              ['Synchronization Bit', 'Required (framing bits added to each frame)', 'NO synchronization bit needed at frame level'],
              ['Link Capacity', 'Must equal sum of all input rates ($n \\times R_{\\text{in}}$)', 'Less than sum of input capacities (sized by statistical average load)'],
            ],
          },
          diagrams: [
            {
              id: 'fig-6-26-tdm',
              figureCode: 'Figure 6.26',
              title: 'Synchronous TDM (Empty Slots + Sync Bit) vs Statistical TDM (Address + Data)',
              marksHint: 'High-Yield 6M Diagram',
              examChecklist: [
                'Sync TDM: Show fixed pre-assigned slots with wasted empty slots and framing/sync bit',
                'Stat TDM: Show compact [addr|data] slots with zero empty slots and no framing bit',
              ],
            },
          ],
        },
      ],
      labId: 'mux-switch',
      numericals: [
        {
          id: 'm3-num-1',
          title: 'FDM Guard Band & AMPS Cellular Users (Examples 6.1, 6.2, 6.3 & AMPS)',
          problem: '(a) Five 100-kHz channels multiplexed with 10-kHz guard bands: find minimum bandwidth. (b) Four 1-Mbps digital channels share a 1-MHz satellite channel via FDM: design modulation. (c) AMPS uses 824–849 MHz (send) and 869–894 MHz (receive) with 30-kHz/user and 42 control channels: how many simultaneous users?',
          steps: [
            { text: '(a) 5 channels require $5 - 1 = 4$ guard bands:', latex: 'B_{\\min} = (5 \\times 100\\text{ kHz}) + (4 \\times 10\\text{ kHz}) = 540\\text{ kHz}' },
            { text: '(b) Divide 1 MHz into 4 channels of $250\\text{ kHz}$ each. Each 1 Mbps stream must fit in 250 kHz $\\implies 4\\text{ bits/Hz} \\implies$ use **16-QAM** ($r=4$).' },
            { text: '(c) Each band width = $849 - 824 = 25\\text{ MHz}$:', latex: '\\frac{25\\text{ MHz}}{30\\text{ kHz}} = 833.33 \\to 832\\text{ channels} \\implies 832 - 42\\text{ control} = 790\\text{ simultaneous users}' },
          ],
          answer: '(a) 540 kHz · (b) 4 × 250 kHz with 16-QAM · (c) 790 users',
        },
        {
          id: 'm3-num-2',
          title: 'Synchronous TDM Bit/Slot/Frame Calculations (Examples 6.6, 6.8, 6.9)',
          problem: '(a) Four 1-Mbps connections multiplexed 1 bit at a time: find input bit duration, output bit duration, output bit rate, frame rate. (b) Four 100-bytes/s channels multiplexed 1 byte/channel: find frame size, frame rate, frame duration, link bit rate. (c) Four 100-kbps channels with 2-bit time slots: find frame rate, frame duration, bit rate, bit duration.',
          steps: [
            { text: '(a) 4 × 1 Mbps, 1-bit slot:', latex: 'T_{\\text{in}} = 1\\ \\mu\\text{s}, \\quad T_{\\text{out}} = \\frac{1}{4}\\ \\mu\\text{s}, \\quad R_{\\text{out}} = 4\\text{ Mbps}, \\quad F = 1{,}000{,}000\\text{ frames/s}' },
            { text: '(b) 4 × 100 B/s, 1 byte/slot: Frame = $4\\text{ bytes} = 32\\text{ bits}$, $F = 100\\text{ frames/s}$, $T_{\\text{frame}} = 1/100\\text{ s}$:', latex: 'R_{\\text{out}} = 100 \\times 32 = 3200\\text{ bps}' },
            { text: '(c) 4 × 100 kbps, 2 bits/slot ($8\\text{ bits/frame}$):', latex: 'F = \\frac{100{,}000}{2} = 50{,}000\\text{ frames/s}, \\quad T_{\\text{frame}} = 20\\ \\mu\\text{s}, \\quad R_{\\text{out}} = 50{,}000 \\times 8 = 400\\text{ kbps}, \\quad T_{\\text{bit}} = 2.5\\ \\mu\\text{s}' },
          ],
          answer: '(a) 1μs, 0.25μs, 4 Mbps, 1M fps · (b) 32b, 100 fps, 10ms, 3200 bps · (c) 50k fps, 20μs, 400 kbps, 2.5μs',
        },
        {
          id: 'm3-num-3',
          title: 'TDM with Synchronizing Bit & Multi-Slot Allocation (Ex 6.10 & Unbalanced Rates)',
          problem: '(a) Four sources each create 250 characters/s (8-bit chars), interleaved 1 char/source + 1 sync bit/frame. Find source rate, char duration, frame rate, frame duration, bits/frame, and link bit rate. (b) Multiplex a 100-kbps channel and a 200-kbps channel.',
          steps: [
            { text: '(a) Each source rate = $250 \\times 8 = 2000\\text{ bps}$ ($2\\text{ kbps}$), char duration = $1/250 = 4\\text{ ms}$, $F = 250\\text{ frames/s}$, $T_{\\text{frame}} = 4\\text{ ms}$:', latex: '\\text{Bits/frame} = 4 \\times 8 + 1 = 33\\text{ bits} \\implies R_{\\text{link}} = 250 \\times 33 = 8250\\text{ bps}' },
            { text: '(b) Give 1 slot to 100-kbps channel & 2 slots to 200-kbps channel ($3\\text{ bits/frame}$):', latex: 'F = 100{,}000\\text{ frames/s}, \\quad T_{\\text{frame}} = 10\\ \\mu\\text{s}, \\quad R_{\\text{link}} = 100{,}000 \\times 3 = 300\\text{ kbps}' },
          ],
          answer: '(a) 33 bits/frame, 8250 bps · (b) 1 + 2 slots, 100k fps, 10 μs, 300 kbps',
        },
      ],
    },
    {
      id: 'm3-spread-spectrum',
      moduleId: 3,
      title: '3.2 Spread Spectrum (FHSS & DSSS)',
      syllabusRef: 'Ch. 6.2 · Attached: UNIT3 p.60–61 + Forouzan 5E Ch. 6.2',
      summary:
        'Why wireless systems deliberately expand signal bandwidth for security and anti-jamming: Principles of Spread Spectrum, Frequency Hopping Spread Spectrum (FHSS), and Direct Sequence Spread Spectrum (DSSS).',
      blocks: [
        {
          heading: 'Spread Spectrum Principles',
          bullets: [
            'Unlike multiplexing (which maximizes bandwidth efficiency), **Spread Spectrum (SS)** intentionally spreads an original signal of bandwidth $B$ into a **much wider bandwidth $B_{ss}$** for **wireless LANs/WANs** where air is shared.',
            '**Goals**: Prevent **eavesdropping/interception** and resist malicious **jamming** and narrowband interference through redundancy.',
            '**Two Strict Requirements**: (1) Allocated bandwidth $B_{ss}$ must be far larger than original $B$. (2) Bandwidth expansion must be performed **after** signal creation by a process **independent of the original data**, using a pseudo-random **spreading code** known to sender and receiver.',
          ],
        },
        {
          heading: '1. Frequency Hopping Spread Spectrum (FHSS)',
          bullets: [
            'Uses $M$ different carrier frequencies modulated by the source signal. At each short hopping interval, the **Pseudorandom Code Generator (PRNG)** outputs a **$k$-bit pattern** pointing into a **Frequency Table** (up to $2^k$ frequencies).',
            'The **Frequency Synthesizer** creates the selected carrier frequency and feeds a second modulator that shifts the signal onto that band.',
            '**Bandwidth Sharing**: Multiple FHSS stations can share the same $M$-channel band simultaneously if their hopping patterns avoid collisions (used in **Bluetooth** — 79 channels, 1600 hops/sec).',
          ],
          diagrams: [
            {
              id: 'fig-6-fhss',
              figureCode: 'Forouzan Ch. 6.2 (FHSS)',
              title: 'Frequency Hopping Spread Spectrum (FHSS) Architecture',
              marksHint: 'Common 4M–6M Diagram',
              examChecklist: [
                'Original signal → Modulator → Frequency Synthesizer driven by Frequency Table ← k-bit Pseudorandom Code Generator',
                'Show time-vs-frequency hopping staircase plot across 2ᵏ frequencies',
              ],
            },
          ],
        },
        {
          heading: '2. Direct Sequence Spread Spectrum (DSSS)',
          bullets: [
            'Replaces **each single data bit** with **$n$ bits** using a high-rate **spreading code (chip code)** — each sub-bit is called a **chip**.',
            'Example (**IEEE 802.11 Wi-Fi Barker Sequence**, $n = 11$ chips: `10110111000`): Data bit `1` (polar `+1`) multiplies with the 11-chip code; bit `0` (`−1`) sends the inverted 11-chip code.',
            'If original signal needs bandwidth $B$, the DSSS signal requires **$B_{ss} = n \\times B$** (11× wider). At receiver, multiplying again by the identical chip code collapses the desired signal back to $B$ while spreading narrowband jamming noise out.',
          ],
          diagrams: [
            {
              id: 'fig-6-dsss',
              figureCode: 'Forouzan Ch. 6.2 (DSSS)',
              title: 'Direct Sequence Spread Spectrum (DSSS — Chip Spreading)',
              marksHint: 'Common 4M–6M Diagram',
              examChecklist: [
                'Data bit (+1 / −1) multiplied by n-chip spreading code (e.g., 11-bit IEEE 802.11 Barker sequence)',
                'Show expanded spread waveform with bandwidth B_ss = n × B',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm3-switching',
      moduleId: 3,
      title: '3.3 Switching: Circuit-Switched, Message-Switched & Packet-Switched Networks',
      syllabusRef: 'Ch. 8.1–8.3 · Attached: U-1-ch-1.pdf (Slides 1.42–1.51) + Forouzan Ch. 8.1–8.3',
      summary:
        'Connecting devices across large networks via switches: Circuit Switching (3 phases, delay, pros/cons), Message Switching (store-and-forward), and Packet Switching (Datagram vs Virtual-Circuit networks).',
      blocks: [
        {
          heading: '1. Circuit-Switched Networks (Physical Layer)',
          bullets: [
            'Establishes a **dedicated physical end-to-end path** between sender and receiver before any data transfer (classic public telephone network).',
            '**Three Mandatory Phases**: (1) **Circuit Establishment (Setup)** — request signal reserves links & receives ACK (~10 s in old telephony); (2) **Data Transfer** — continuous stream at fixed bandwidth with zero routing overhead; (3) **Circuit Disconnect (Teardown)** — releases dedicated resources.',
            '**Advantages**: Dedicated channel, fixed guaranteed bandwidth, minimal delay once path is established (ideal for constant-rate voice).',
            '**Disadvantages**: Long setup time; expensive; **inefficient** (reserved capacity is completely wasted during silence/idle periods; no other user can share the free link).',
          ],
          diagrams: [
            {
              id: 'fig-8-circuit',
              figureCode: 'Slide 1.44 & Ch. 8.1',
              title: 'Circuit Switching — Dedicated End-to-End Physical Path',
              marksHint: 'Common 4M–6M Q',
              examChecklist: [
                'Highlight 1 continuous dedicated path A→S1→S2→S4→S6→B across intermediate switches',
                'List all 3 mandatory phases: Setup → Data Transfer → Disconnect',
              ],
            },
          ],
        },
        {
          heading: '2. Message Switching (Store-and-Forward — Slides 1.46–1.48)',
          bullets: [
            'No dedicated path; entire message (with destination address appended) is sent as one unit, **stored completely at each intermediate node**, then forwarded dynamically to the next node (**store-and-forward network**).',
            '**Advantages**: Shared channels improve bandwidth efficiency; reduces traffic congestion via temporary buffering; supports priorities and unlimited message sizes.',
            '**Disadvantages**: Intermediate switches need massive storage; **long end-to-end delay** due to storing entire messages at every hop.',
          ],
        },
        {
          heading: '3. Packet-Switched Networks: Datagram vs Virtual-Circuit (Ch. 8.3 & Slides 1.49–1.51)',
          bullets: [
            'Message is split into smaller fixed-upper-limit **packets**, each containing a header (source address, destination address, sequence number). No massive secondary storage needed; packets reroute around busy/failed nodes (**cost-effective, reliable, efficient**).',
            '**A. Datagram Networks (Connectionless — Network Layer / Internet)**: Each packet is treated **independently** and routed via routing tables using its **full destination address**. Packets of the same message may take **different paths**, arrive **out of order** (reassembled using sequence numbers), or experience variable delay/loss.',
            '**B. Virtual-Circuit (VC) Networks (Connection-Oriented — Data Link / WAN e.g. Frame Relay, ATM)**: Cross between circuit and datagram switching. Uses **3 phases (Setup, Data Transfer, Teardown)** to establish a pre-planned logical route. Each packet carries a short **local VCI (Virtual-Circuit Identifier)** swapped at each switch via switching tables; **all packets follow the exact same path and arrive in order**.',
          ],
          table: {
            title: 'Master Comparison: Circuit Switching vs Datagram vs Virtual-Circuit Packet Switching',
            headers: ['Property', 'Circuit Switching', 'Datagram Packet Switching', 'Virtual-Circuit Switching'],
            rows: [
              ['Layer', 'Physical Layer', 'Network Layer', 'Data-Link / Network Layer'],
              ['Dedicated Path?', 'Yes (physical resources reserved)', 'No (each packet routed independently)', 'Logical path fixed during Setup (shared links)'],
              ['Setup / Teardown?', 'Required (3 phases)', 'Not required (connectionless)', 'Required (3 phases)'],
              ['Addressing per Packet', 'None during transfer', 'Full global source & destination address', 'Short local VCI (Virtual-Circuit Identifier)'],
              ['Packet Order', 'In order (continuous stream)', 'May arrive out of order', 'Always arrives in order'],
              ['Bandwidth Efficiency', 'Low (wasted when idle)', 'High (statistical link sharing)', 'High (resources allocated on demand or setup)'],
            ],
          },
          diagrams: [
            {
              id: 'fig-8-packet',
              figureCode: 'Slide 1.50 & Ch. 8.3',
              title: 'Packet Switching: Datagram Multi-Path Routing & Virtual-Circuit VCI Swapping Table',
              marksHint: 'High-Yield 8M Q',
              examChecklist: [
                'Datagram: Show packets 1, 2, 3, 4 splitting across different paths S1..S6 and reassembling at B',
                'Virtual Circuit: Show Switch table mapping (In Port, In VCI) → (Out Port, Out VCI) with in-order delivery',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm3-error-control',
      moduleId: 3,
      title: '3.4 Error Detection & Correction: Block Coding, Cyclic Codes (CRC) & Checksum',
      syllabusRef: 'Ch. 10.1–10.4 · Syllabus Module III (Forouzan 5E Ch. 10.1–10.4)',
      summary:
        'Single-bit vs burst errors, redundancy, Block Coding (Hamming distance, d_min theorems, Linear Block & Parity codes), Cyclic Redundancy Check (CRC encoder/decoder, binary long division & polynomials), and 1’s-complement Checksum.',
      blocks: [
        {
          heading: '1. Introduction to Errors & Coding (Ch. 10.1)',
          bullets: [
            '**Single-Bit Error**: Only 1 bit of a given data unit (byte/frame) flips from `0→1` or `1→0`. Rare in serial transmission.',
            '**Burst Error**: **2 or more bits** in the data unit have changed (does NOT mean all bits between first and last corrupted bit changed — length is measured from first corrupted bit to last corrupted bit). Far more likely because noise duration usually exceeds single bit duration.',
            '**Redundancy**: Central concept of error detection/correction — sender appends extra **redundant bits** generated from data; receiver uses them to verify integrity and strips them off.',
            '**Detection vs Correction**: Detection only asks *"Has any error occurred?"* (simpler; triggers retransmission). **Forward Error Correction (FEC)** needs to know the exact count AND exact bit locations of errors (requires far more redundant bits).',
          ],
        },
        {
          heading: '2. Block Coding, Hamming Distance & Linear Block Codes (Ch. 10.2)',
          bullets: [
            'Message is divided into **$k$-bit datawords**; encoder adds $r$ redundant bits to form **$n$-bit codewords** ($n = k + r$). Out of $2^n$ possible bit patterns, only **$2^k$ are valid codewords**; the remaining **$2^n - 2^k$ are invalid**. If receiver gets an invalid codeword, an error is detected!',
            '**Hamming Distance $d(x, y)$**: Number of bit positions in which two words $x$ and $y$ differ (computed by XORing $x \\oplus y$ and counting the `1`s). Example: $d(10101, 11110) = 3$.',
            '**Minimum Hamming Distance ($d_{\\min}$)**: Smallest Hamming distance between ALL possible pairs of valid codewords in a coding scheme.',
            '**Linear Block Code**: A code where the XOR of any two valid codewords always produces another valid codeword. Consequently, $d_{\\min}$ equals the **minimum Hamming weight** (minimum number of `1`s) of any nonzero valid codeword!',
            '**Simple Parity-Check Code**: Adds 1 parity bit so total `1`s are even ($n = k+1$, **$d_{\\min} = 2$**). Detects **any odd number of bit errors** (1, 3, 5...), fails on even errors. **2D Parity** arranges data in rows/columns to catch most burst errors.',
          ],
          formulas: [
            { label: 'Hamming Distance Detection & Correction Theorems (MEMORIZE!)', latex: 'd_{\\min} \\ge s + 1 \\text{ (detect up to } s \\text{ errors)}, \\qquad d_{\\min} \\ge 2t + 1 \\text{ (correct up to } t \\text{ errors)}' },
            { label: 'Hamming Code C(7,4) Minimum Distance', latex: 'k = 4,\\; n = 7,\\; d_{\\min} = 3 \\implies \\text{detects up to 2 errors OR corrects 1 single-bit error}' },
          ],
        },
        {
          heading: '3. Cyclic Codes & CRC (Cyclic Redundancy Check — Ch. 10.3)',
          bullets: [
            'Special linear block codes with the **cyclic property**: cyclically shifting any valid codeword produces another valid codeword.',
            '**CRC Encoding (Sender)**: Given $k$-bit dataword and $(n-k+1)$-bit **Divisor (Generator)** $G$: (1) Append $(n-k)$ zeros to dataword; (2) Perform **Modulo-2 binary division (XOR without borrow/carry)** by divisor $G$; (3) Append the $(n-k)$-bit **Remainder (CRC)** in place of the zeros to form the $n$-bit codeword.',
            '**CRC Decoding (Receiver)**: Divide received $n$-bit codeword by the exact same divisor $G$ using Modulo-2 XOR. The remainder is the **Syndrome**. If **Syndrome = all 0s** → accept dataword; if **Syndrome $\\neq 0$** → error detected, discard frame!',
            '**Polynomial Representation**: Bit pattern `1011` represents $x^3 + x + 1$. A good generator polynomial $G(x)$ must have at least two terms and coefficient of $x^0$ equal to `1`. Standard CRCs: **CRC-8**, **CRC-12**, **CRC-16**, **CRC-CCITT**, **CRC-32** (Ethernet IEEE 802.3).',
            '**Error-Detection Power of CRC**: Detects (1) ALL single-bit errors, (2) ALL double-bit errors (if $G(x)$ has proper factors), (3) ALL odd-number bit errors (if $(x+1)$ divides $G(x)$), and (4) ALL burst errors of length $\\le$ degree of $G(x)$!',
          ],
          diagrams: [
            {
              id: 'fig-10-crc',
              figureCode: 'Forouzan Ch. 10.3',
              title: 'CRC (Cyclic Redundancy Check) Encoder & Decoder Architecture',
              marksHint: 'Guaranteed 8M–10M Q',
              examChecklist: [
                'Sender: Dataword + (n−k) zeros → Mod-2 Divisor → Remainder appended to form Codeword',
                'Receiver: Mod-2 Divisor → Syndrome = 000 (Accept) vs Syndrome ≠ 000 (Discard)',
                'Note Hamming bounds: Detect s errors (d_min ≥ s+1), Correct t errors (d_min ≥ 2t+1)',
              ],
            },
          ],
        },
        {
          heading: '4. Checksum (Ch. 10.4 — Used in IP, TCP, UDP)',
          orderedList: [
            '**Sender Side**: Divide data into $m$-bit sections (e.g., 16-bit words in IP/TCP, or 4-bit numbers in textbook examples).',
            'Add all sections using **1’s-complement arithmetic** (wrap any overflow carry bits back into the LSB).',
            '**Complement (flip all bits)** of the wrapped sum to obtain the **Checksum**, and send it alongside the data.',
            '**Receiver Side**: Add all received sections **including the Checksum** using 1’s-complement arithmetic (wrapping carries).',
            'Complement the final wrapped sum. If the result is **all 0s (zero)**, accept the packet; otherwise discard as corrupted!',
          ],
          diagrams: [
            {
              id: 'fig-10-checksum',
              figureCode: 'Forouzan Ch. 10.4',
              title: '1’s-Complement Checksum Flow (Sender Wrap + Complement → Receiver Zero Check)',
              marksHint: 'Common 6M Diagram',
              examChecklist: [
                'Show summing data words → wrapping carry bits → 1’s complement = Checksum',
                'Receiver adds data + checksum → wraps carry → 1’s complement == 0000₂ (Accept)',
              ],
            },
          ],
        },
      ],
      labId: 'error-control',
      numericals: [
        {
          id: 'm3-num-4',
          title: 'CRC Modulo-2 Encoding & Error Checking (Classic Forouzan Ex 10.14)',
          problem: 'Encode dataword `1001` using CRC divisor `1011` ($x^3 + x + 1$). Show both Sender encoding and Receiver checking (no error vs 1-bit error at bit 5).',
          given: ['Dataword = `1001` ($k=4$)', 'Divisor = `1011` ($4$ bits $\\implies$ append $4-1 = 3$ zeros)'],
          steps: [
            { text: '1. Augment dataword with 3 zeros: `1001000`. Divide `1001000` by `1011` using XOR:' },
            { text: 'Step 1 (MSB=1): `1001` ⊕ `1011` = `0010` → drop `0` → `0100`' },
            { text: 'Step 2 (MSB=0): `0100` ⊕ `0000` = `0100` → drop `0` → `1000`' },
            { text: 'Step 3 (MSB=1): `1000` ⊕ `1011` = `0011` → drop `0` → `0110`' },
            { text: 'Step 4 (MSB=0): `0110` ⊕ `0000` = `0110` → **Remainder = `110`**' },
            { text: '2. Transmitted Codeword = `1001` + `110` = **`1001110`**.' },
            { text: '3. Receiver (no error): `1001110` ÷ `1011` gives **Syndrome = `000`** → Accept `1001`!' },
            { text: '4. Receiver (corrupted to `1000110`): `1000110` ÷ `1011` gives **Syndrome = `011` ≠ `000`** → Discard!' },
          ],
          answer: 'CRC Remainder = 110 · Codeword = 1001110',
        },
        {
          id: 'm3-num-5',
          title: '1’s-Complement Checksum Calculation (Forouzan Ex 10.22)',
          problem: 'Calculate the 4-bit checksum for the 5 numbers `(7, 11, 12, 0, 6)` at the sender, and verify at the receiver.',
          steps: [
            { text: '1. Sender raw sum:', latex: '7 + 11 + 12 + 0 + 6 = 36 = (100100)_2' },
            { text: '2. Wrap the upper carry bits `(10)_2 = 2` into lower 4 bits `(0100)_2 = 4`:', latex: '4 + 2 = 6 = (0110)_2' },
            { text: '3. Take 1’s complement (invert bits / subtract from 15):', latex: '\\text{Checksum} = 15 - 6 = 9 = (1001)_2' },
            { text: '4. Sender transmits `(7, 11, 12, 0, 6, 9)`. Receiver adds all 6 values:', latex: '36 + 9 = 45 = (101101)_2 \\xrightarrow{\\text{wrap}} (1101)_2 + (10)_2 = 13 + 2 = 15 = (1111)_2' },
            { text: '5. Receiver takes 1’s complement of `(1111)_2`:', latex: '\\overline{(1111)_2} = (0000)_2 = 0 \\implies \\text{No Error! Accept!}' },
          ],
          answer: 'Checksum = 9 (1001₂); Receiver yields 0000₂ (Valid)',
        },
      ],
      examQuestions: [
        'Explain FDM, WDM, Synchronous TDM, and Statistical TDM with neat diagrams. (10 Marks)',
        'Compare Circuit Switching, Datagram Packet Switching, and Virtual-Circuit Switching. (8 Marks)',
        'Explain CRC encoding and decoding with an example. Also state Hamming distance formulas for detecting $s$ errors and correcting $t$ errors. (10 Marks)',
      ],
    },
  ],
};
