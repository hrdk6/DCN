import { ModuleMeta } from '../types';

export const module2: ModuleMeta = {
  id: 2,
  roman: 'Module II',
  title: 'Digital Transmission, PCM, Modes & Analog Transmission',
  subtitle: 'Line coding (Polar, Bipolar, Manchester), Pulse Code Modulation (PCM), Serial/Parallel modes, and ASK/FSK/PSK/QAM',
  hours: '08 Hours',
  textbookChapters: 'Forouzan 5E: Ch. 4.1–4.3, 5.1',
  accentHex: '#0D9488',
  topics: [
    {
      id: 'm2-line-coding-basics',
      moduleId: 2,
      title: '2.1 Digital-to-Digital Conversion: Line Coding Fundamentals',
      syllabusRef: 'Ch. 4.1 · Attached: U-2_GCR.ppt (Slides 4.1–4.17, 4.99–4.103)',
      summary:
        'Data elements vs signal elements (ratio r), bit rate vs baud rate, bandwidth relationships, and the six essential characteristics of a good line coding scheme.',
      keyDefinitions: [
        {
          term: 'Line Coding',
          definition:
            'The process of converting digital data (a sequence of binary 1s and 0s) into a digital signal (voltage levels) at the sender, and decoding it back at the receiver. Line coding is always needed (unlike block coding and scrambling).',
        },
        {
          term: 'Data Element vs Signal Element',
          definition:
            'A **data element** is the smallest unit of information (1 bit — what is carried). A **signal element** is the shortest timewise unit of a digital signal (the carrier). Ratio $r$ = number of data elements carried per signal element.',
        },
        {
          term: 'Data Rate (N) vs Signal Rate (S)',
          definition:
            '**Data rate (bit rate)** $N$ is the number of data elements (bits) sent per second (**bps**). **Signal rate (baud rate / pulse rate / modulation rate)** $S$ is the number of signal elements sent per second (**baud**).',
        },
      ],
      blocks: [
        {
          heading: 'Core Line Coding Formulas (Slides 4.8–4.12, 4.60–4.61)',
          paragraphs: [
            'A major design goal is to **increase data rate $N$** (higher speed) while **decreasing signal rate $S$** (lower required bandwidth, since baud rate—not bit rate—determines bandwidth). Using case factor $c$ (best, worst, or average $c = 1/2$):',
          ],
          formulas: [
            { label: 'Average Signal Rate (Baud Rate)', latex: 'S_{\\text{ave}} = c \\times N \\times \\frac{1}{r}\\ \\text{baud}', where: 'N = bit rate (bps), r = data elements per signal element, c = case factor (usually 1/2)' },
            { label: 'Minimum Bandwidth & Maximum Data Rate', latex: 'B_{\\min} = c \\times N \\times \\frac{1}{r}, \\qquad N_{\\max} = \\frac{1}{c} \\times B \\times r = 2 \\times B \\times \\log_2 L' },
            { label: 'Minimum Required Bandwidth for L-level Signal', latex: 'B_{\\min} = \\frac{N}{2 \\log_2 L}\\ \\text{Hz}' },
          ],
          diagrams: [
            {
              id: 'fig-4-2-elements',
              figureCode: 'Figures 4.2, 4.3 & 4.4',
              title: 'Data vs Signal Elements (r), Synchronization Drift & Line Coding Taxonomy',
              marksHint: 'Common 4M–6M Q',
              examChecklist: [
                'Show r=1 (1 bit/signal), r=1/2 (1 bit/2 signals), r=2 (2 bits/1 signal), r=4/3 (4 bits/3 signals)',
                'Show 5 branches of Figure 4.4: Unipolar (NRZ), Polar (NRZ, RZ, Biphase), Bipolar (AMI, Pseudoternary), Multilevel, Multitransition',
              ],
            },
          ],
        },
        {
          heading: 'Six Desirable Characteristics of a Line Coding Scheme (Slides 4.13–4.16, 4.99–4.103)',
          orderedList: [
            '**No Baseline Wandering**: The receiver evaluates incoming signal power against a running average called the **baseline**. Long strings of identical bits (0s or 1s) drift this baseline (**baseline wandering**), causing decoding errors. Good coding prevents long constant runs.',
            '**No DC Components**: When voltage stays constant for a while, very low frequencies around 0 Hz (**DC components**) appear. Systems with transformers or electrical coupling cannot pass DC components over long distances.',
            '**Self-Synchronization**: Sender and receiver bit intervals must match exactly. If the receiver clock is faster/slower (Figure 4.3: sending `10110001` gets misread as `110111000011`), bits are misinterpreted. Self-synchronizing codes embed signal transitions to reset the receiver clock.',
            '**Built-in Error Detection**: Desirable to detect some or all transmission errors directly from illegal signal sequences.',
            '**Immunity to Noise and Interference**: Ability to resist channel noise and external interference.',
            '**Low Complexity**: Fewer voltage levels and simpler hardware keep implementation cost low (e.g., 4-level signaling is harder to interpret than 2-level).',
          ],
        },
      ],
      numericals: [
        {
          id: 'm2-num-1',
          title: 'Average Baud Rate Calculation (Slide 4.10)',
          problem: 'A signal carries data with one data element per signal element ($r=1$). If the bit rate is $100\\text{ kbps}$, find the average baud rate if $c$ is between $0$ and $1$.',
          given: ['$r = 1$', '$N = 100{,}000\\text{ bps}$', '$c_{\\text{ave}} = 1/2$'],
          steps: [
            { text: 'Apply $S_{\\text{ave}} = c \\times N \\times (1/r)$:', latex: 'S_{\\text{ave}} = \\frac{1}{2} \\times 100{,}000 \\times \\frac{1}{1} = 50{,}000\\text{ baud} = 50\\text{ kbaud}' },
          ],
          answer: '50 kbaud',
        },
      ],
    },
    {
      id: 'm2-line-coding-schemes',
      moduleId: 2,
      title: '2.2 Line Coding Schemes: Polar, Bipolar & Manchester Coding',
      syllabusRef: 'Ch. 4.1 (Syllabus: Only Polar, Bipolar & Manchester) · Attached: U-2_GCR.ppt (Slides 4.18–4.35, 4.62–4.98)',
      summary:
        'Exact encoding rules, Forouzan/IEEE 802.3 conventions, bandwidth, synchronization, DC properties, and worked waveform examples for Unipolar NRZ, Polar NRZ-L, Polar NRZ-I, Polar RZ, Manchester, Differential Manchester, Bipolar AMI, and Pseudoternary.',
      blocks: [
        {
          heading: '1. Unipolar NRZ (Baseline Reference — Slides 4.18, 4.62–4.67)',
          bullets: [
            'All voltage levels are on one side of the time axis: **Bit `1` = Positive voltage (+V)**, **Bit `0` = Zero voltage (0 V)**. Non-Return-to-Zero means signal does not return to zero at mid-bit.',
            'High DC component, severe baseline wandering, poor synchronization, and high normalized power (double that of Polar NRZ).',
          ],
        },
        {
          heading: '2. Polar Schemes — Voltages on BOTH Sides of Time Axis (+V and −V)',
          bullets: [
            '**Polar NRZ-L (Non-Return-to-Zero Level)** (Slides 4.19–4.22, 4.69–4.73): The **voltage level** determines the bit. Exact class convention: **`0` = Positive (+V), `1` = Negative (−V)**. Suffers baseline wandering & sync loss on long runs of 0s OR 1s, AND suffers from **sudden polarity inversion** in twisted-pair wires (flips all 0s ↔ 1s). $S_{\\text{ave}} = N/2$, $B_{\\min} = N/2$.',
            '**Polar NRZ-I (Non-Return-to-Zero Invert)** (Slides 4.20–4.23, 4.74–4.77): The **change or lack of change** in voltage determines the bit. Exact class convention (assuming positive initial logic): **`0` = No transition**, **`1` = Transition (invert voltage)** at start of bit. Immune to sudden wire polarity swap; baseline/sync issue happens ONLY on long runs of `0`s. $S_{\\text{ave}} = N/2$, $B_{\\min} = N/2$.',
            '**Polar RZ (Return-to-Zero)** (Slides 4.24–4.26, 4.79–4.83): Uses **three levels** (`+V`, `0`, `-V`) and transitions **to zero in the middle of every bit**. Exact class convention: **`0` = −V in first half, 0 in second half**; **`1` = +V in first half, 0 in second half**. Self-synchronizing and **no DC component**, BUT requires 2 signal elements per bit ($r = 1/2$), so **$S_{\\text{ave}} = N$ and $B_{\\min} = N$ (double bandwidth)**, and still vulnerable to polarity reversal.',
          ],
        },
        {
          heading: '3. Biphase Schemes: Manchester & Differential Manchester (Slides 4.27–4.32, 4.84–4.88)',
          bullets: [
            '**Manchester Coding (IEEE 802.3 convention)**: Combines RZ (mid-bit transition for synchronization) + NRZ-L (level determines bit). Bit duration is split into two halves: **`0` = Positive-to-Negative (+V → −V) transition at middle**; **`1` = Negative-to-Positive (−V → +V) transition at middle**.',
            '**Differential Manchester**: Combines RZ + NRZ-I. There is **ALWAYS a transition in the middle of every bit** (clock recovery), while bit value is determined at the **beginning of the bit**: **Next bit `0` = Transition (inversion) at start of bit**; **Next bit `1` = NO transition at start of bit**.',
            '**Key Properties**: Both are **self-synchronizing**, have **zero DC component** and **no baseline wandering**, and use only 2 voltage levels. Trade-off: $r = 1/2$, so **$S_{\\text{ave}} = N$ and $B_{\\min} = N$ (2× the bandwidth of NRZ)**.',
          ],
          callout: {
            kind: 'exam',
            title: 'Exam Drawing Rule (U-2_GCR.ppt Slides 4.29 & 4.84)',
            text: 'Always state the convention explicitly on your exam paper before sketching: e.g., *"Using IEEE 802.3 / Forouzan convention: 0 = High-to-Low (┐), 1 = Low-to-High (┘)"* and mark the vertical bit-interval grid lines cleanly!',
          },
        },
        {
          heading: '4. Bipolar Schemes (Multilevel Binary): AMI & Pseudoternary (Slides 4.30–4.35, 4.89–4.98)',
          bullets: [
            'Uses **three voltage levels (`+V`, `0`, `−V`)**: one bit value stays at `0 V`, while the other alternates between `+V` and `−V`.',
            '**Bipolar AMI (Alternate Mark Inversion)**: *"Mark"* (from telegraphy) means `1`. **`0` = Zero voltage (0 V)**; **`1` = Alternating `+V` and `−V`**. Used for long-distance communication (e.g., T-1 lines).',
            '**Pseudoternary**: Exact opposite of AMI: **`1` = Zero voltage (0 V)**; **`0` = Alternating `+V` and `−V`**.',
            '**Why NO DC Component in Bipolar?**: Long runs of `1`s alternate `+V/−V` (zero average power); long runs of `0`s sit at `0 V` (zero amplitude = zero DC). Energy concentrates around $N/2$, giving **same low bandwidth as NRZ ($B_{\\min} = N/2$)**! Trade-off: AMI loses sync during long runs of `0`s (solved by scrambling like B8ZS/HDB3).',
          ],
          table: {
            title: 'Master Comparison of All Line Coding Schemes',
            headers: ['Scheme', 'Voltage Levels', 'Encoding Rule (Forouzan)', 'Ratio r', 'S_ave & B_min', 'DC Component', 'Self-Sync'],
            rows: [
              ['Unipolar NRZ', '2 (`0, +V`)', '`0→0`, `1→+V`', '$1$', '$N/2$', 'Yes (Severe)', 'No'],
              ['Polar NRZ-L', '2 (`+V, -V`)', '`0→+V`, `1→-V`', '$1$', '$N/2$', 'Yes (long runs)', 'No'],
              ['Polar NRZ-I', '2 (`+V, -V`)', '`0→No change`, `1→Invert`', '$1$', '$N/2$', 'Yes (long 0s)', 'Partial (only 1s)'],
              ['Polar RZ', '3 (`+V, 0, -V`)', '`0→-V to 0`, `1→+V to 0`', '$1/2$', '$N$', 'No', 'Yes'],
              ['Manchester', '2 (`+V, -V`)', '`0→+V to -V`, `1→-V to +V`', '$1/2$', '$N$ (2× NRZ)', 'No', 'Yes'],
              ['Diff. Manchester', '2 (`+V, -V`)', 'Mid-bit always; `0→Start inv`, `1→No inv`', '$1/2$', '$N$ (2× NRZ)', 'No', 'Yes'],
              ['Bipolar AMI', '3 (`+V, 0, -V`)', '`0→0`, `1→Alt +V/-V`', '$1$', '$N/2$', 'No', 'No (long 0s)'],
              ['Pseudoternary', '3 (`+V, 0, -V`)', '`1→0`, `0→Alt +V/-V`', '$1$', '$N/2$', 'No', 'No (long 1s)'],
            ],
          },
          diagrams: [
            {
              id: 'fig-line-coding-master',
              figureCode: 'Slides 4.25–4.97',
              title: 'Exact Exam Waveform Sheet: NRZ-L, NRZ-I, RZ, Manchester, Diff Manchester, AMI & Pseudoternary for 01001101',
              marksHint: 'Guaranteed 8M–10M Q',
              examChecklist: [
                'Draw dashed vertical lines for every bit slot and write the bits clearly along the top',
                'Draw horizontal 0 V center axis with +V and −V labeled on left',
                'Check NRZ-L (0=+V, 1=−V) vs Manchester (0=High→Low, 1=Low→High)',
                'Check Bipolar AMI alternating +V / −V on every 1, staying flat on 0',
              ],
            },
          ],
        },
      ],
      labId: 'modulation',
      numericals: [
        {
          id: 'm2-num-2',
          title: 'NRZ-I Signal Rate & Minimum Bandwidth (Slide 4.23)',
          problem: 'A system uses NRZ-I to transfer $1\\text{ Mbps}$ (and $10\\text{ Mbps}$) data. Find the average signal rate $S_{\\text{ave}}$ and minimum bandwidth $B_{\\min}$.',
          given: ['For NRZ-I: $r = 1$, average case $c = 1/2$, so $S_{\\text{ave}} = N/2$ and $B_{\\min} = S_{\\text{ave}}$'],
          steps: [
            { text: 'For $N = 1\\text{ Mbps}$ (note: Slide 4.23 prints 10 Mbps as a typo for 1 Mbps):', latex: 'S_{\\text{ave}} = \\frac{1{,}000{,}000}{2} = 500\\text{ kbaud}, \\quad B_{\\min} = 500\\text{ kHz}' },
            { text: 'For exact $N = 10\\text{ Mbps}$:', latex: 'S_{\\text{ave}} = \\frac{10\\text{ Mbps}}{2} = 5\\text{ Mbaud}, \\quad B_{\\min} = 5\\text{ MHz}' },
          ],
          answer: 'At 1 Mbps → 500 kbaud & 500 kHz; at 10 Mbps → 5 Mbaud & 5 MHz',
        },
      ],
      examQuestions: [
        'Draw the line-coded waveforms for the bit stream `01001101` (or `10011100`) using Polar NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester, Bipolar AMI, and Pseudoternary. (10 Marks)',
        'Explain Baseline Wandering, DC Component, and Self-Synchronization. Why does Bipolar AMI have no DC component? (6 Marks)',
      ],
    },
    {
      id: 'm2-pcm',
      moduleId: 2,
      title: '2.3 Physical Layer-2: Analog-to-Digital Conversion (PCM)',
      syllabusRef: 'Ch. 4.2 (Only PCM) · Attached: U-2_GCR.ppt (Slides 4.36–4.59)',
      summary:
        'Complete Pulse Code Modulation (PCM) pipeline: Sampling (Ideal, Natural, Flat-top, Nyquist theorem), Quantization (zones, Δ, error, SNRdB, uniform vs nonuniform companding), Encoding, Decoder signal recovery, and PCM minimum bandwidth.',
      blocks: [
        {
          heading: 'Three Processes of a PCM Encoder (Figure 4.21)',
          orderedList: [
            '**1. Sampling (PAM)**: Analog signal is sampled every $T_s$ seconds (sampling interval/period). Sampling rate $f_s = 1/T_s$. Produces Pulse Amplitude Modulation (PAM) pulses.',
            '**2. Quantization**: Maps infinite continuous sample amplitudes into a finite set of $L$ discrete amplitude zones.',
            '**3. Encoding**: Converts each quantized zone code ($0$ to $L-1$) into an $n_b$-bit binary codeword where $n_b = \\log_2 L$.',
          ],
        },
        {
          heading: 'Step 1: Sampling Methods & Nyquist Theorem (Figures 4.22–4.25)',
          bullets: [
            '**Ideal Sampling**: Instantaneous impulse pulses from the analog signal (theoretical; cannot be easily implemented).',
            '**Natural Sampling**: A high-speed switch turns on briefly during sampling; top of each pulse retains the exact curved shape of the analog signal.',
            '**Flat-Top Sampling (Sample and Hold)**: Most common practical method; circuit samples and holds the amplitude constant for the pulse width.',
            '**Nyquist Sampling Theorem**: To accurately reproduce the original analog signal, (1) the signal must be **band-limited**, and (2) the sampling rate must be **at least twice the highest frequency** ($f_s \\ge 2 f_{\\max}$) — NOT twice the bandwidth (for low-pass signals $B = f_{\\max}$; for bandpass signals $f_{\\max} > B$).',
            '**Oversampling vs Undersampling** (Figures 4.24 & 4.25): $f_s = 2f$ (Nyquist rate), $f_s = 4f$ (Oversampling — clean reconstruction), $f_s = f$ (Undersampling — aliasing / clock hand appears to spin backward!).',
          ],
          diagrams: [
            {
              id: 'fig-4-21-pcm-enc',
              figureCode: 'Figures 4.21 & 4.22',
              title: 'PCM Encoder Pipeline & Three Sampling Methods (Ideal, Natural, Flat-Top)',
              marksHint: 'Guaranteed 8M Q',
              examChecklist: [
                'Encoder: Analog signal → Sampling (PAM) → Quantizing → Encoding → Digital data',
                'Show Ideal (impulses), Natural (curved tops), Flat-top (Sample & Hold)',
              ],
            },
          ],
        },
        {
          heading: 'Step 2: Quantization, Quantization Error & Companding (Figure 4.26)',
          orderedList: [
            'Assume original analog signal has instantaneous amplitudes between $V_{\\min}$ and $V_{\\max}$.',
            'Divide range into $L$ zones, each of height $\\Delta = (V_{\\max} - V_{\\min}) / L$.',
            'Assign quantized codes $0$ to $L-1$ to the **midpoint** of each zone.',
            'Approximate each sample amplitude to its zone midpoint value. (Example: $-20\\text{ V}$ to $+20\\text{ V}$ with $L = 8 \\implies \\Delta = 5\\text{ V}$; audio typically uses $L = 256$, video uses thousands).',
          ],
          bullets: [
            '**Quantization Error**: Difference between real sample value and zone midpoint (bounded by $\\pm \\Delta/2$). Fewer levels $L$ increase quantization error and lower $\\text{SNR}_{\\text{dB}}$.',
            '**Uniform vs Nonuniform Quantization (Companding & Expanding)**: Real signals (like human voice) fluctuate more frequently at lower amplitudes. Nonuniform zones (or **companding** at sender = compressing large amplitudes + **expanding** at receiver) improve $\\text{SNR}_{\\text{dB}}$ for weak signals.',
          ],
          diagrams: [
            {
              id: 'fig-4-26-quant',
              figureCode: 'Figure 4.26',
              title: 'PCM Quantization & 3-Bit Encoding Example (L = 8, −20V to +20V, Δ = 5V)',
              marksHint: 'Classic Numerical Plate',
              examChecklist: [
                'Show 8 zones (0 to 7) from −4D to +4D with midpoints −3.5D .. +3.5D',
                'Include sample values −6.1, 7.5, 16.2, 19.7, 11.0, −5.5, −11.3, −9.4, −6.0',
                'Show normalized values, quantized midpoints, normalized error, code (2,5,7,7,6,2,1,2,2), and 3-bit words',
              ],
            },
          ],
        },
        {
          heading: 'Step 3: Encoding, Signal Recovery (Decoder) & PCM Bandwidth (Figure 4.27)',
          bullets: [
            '**Encoding**: Each quantized sample ($0..L-1$) becomes an $n_b$-bit binary word ($n_b = \\log_2 L$).',
            '**PCM Decoder (Original Signal Recovery)**: Converts incoming binary codewords back into held amplitude pulses forming a **staircase signal**, then passes it through a **Low-Pass Filter (LPF)** with the same cutoff frequency as the original signal to smooth it back into the original analog wave (plus amplification if needed).',
            '**PCM Bandwidth Trade-off**: Digitizing an analog signal of bandwidth $B_{\\text{analog}}$ into $n_b$ bits/sample multiplies minimum channel bandwidth by $n_b$ (assuming NRZ/bipolar $r=1, c=1/2$): $B_{\\min} = n_b \\times B_{\\text{analog}}$.',
          ],
          formulas: [
            { label: 'Nyquist Rate & Zone Height', latex: 'f_s \\ge 2 f_{\\max}, \\qquad \\Delta = \\frac{V_{\\max} - V_{\\min}}{L}' },
            { label: 'Quantization SNR (dB)', latex: '\\text{SNR}_{\\text{dB}} = 6.02 n_b + 1.76\\text{ dB}', where: '$n_b = \\log_2 L$ bits per sample' },
            { label: 'PCM Bit Rate & Minimum Bandwidth', latex: 'N = f_s \\times n_b, \\qquad B_{\\min} = c \\cdot n_b \\cdot 2 B_{\\text{analog}} \\cdot \\frac{1}{r} \\xrightarrow{c=1/2,\\,r=1} n_b \\times B_{\\text{analog}}' },
          ],
          diagrams: [
            {
              id: 'fig-4-27-pcm-dec',
              figureCode: 'Figure 4.27',
              title: 'PCM Decoder Block Diagram (Hold/Staircase Circuit → Low-Pass Filter)',
              marksHint: 'Common 4M Diagram',
              examChecklist: [
                'Decoder: Digital data → Make & connect samples (Staircase) → Low-pass filter → Recovered Analog signal',
              ],
            },
          ],
        },
      ],
      numericals: [
        {
          id: 'm2-num-3',
          title: 'Nyquist Sampling — Low-Pass vs Bandpass (Examples 4.10 & 4.11)',
          problem: '(a) A complex low-pass signal has bandwidth $200\\text{ kHz}$. Find minimum sampling rate. (b) A complex bandpass signal has bandwidth $200\\text{ kHz}$. Find minimum sampling rate.',
          steps: [
            { text: '(a) Low-pass bandwidth spans $0$ to $200\\text{ kHz}$, so $f_{\\max} = 200\\text{ kHz}$:', latex: 'f_s = 2 \\times 200\\text{ kHz} = 400{,}000\\text{ samples/s}' },
            { text: '(b) Bandpass signal: We CANNOT determine $f_s$ because the starting/ending frequencies ($f_{\\max}$) are unknown!' },
          ],
          answer: '(a) 400,000 samples/s · (b) Cannot be found without f_max',
        },
        {
          id: 'm2-num-4',
          title: 'Quantization SNR & Telephone Bits/Sample (Slides 4.51–4.52)',
          problem: '(a) Find $\\text{SNR}_{\\text{dB}}$ for $L = 8$ levels ($n_b = 3$). (b) A telephone subscriber line requires $\\text{SNR}_{\\text{dB}} > 40\\text{ dB}$. Find minimum bits per sample.',
          steps: [
            { text: '(a) For $n_b = \\log_2(8) = 3$:', latex: '\\text{SNR}_{\\text{dB}} = 6.02(3) + 1.76 = 19.82\\text{ dB}' },
            { text: '(b) Solve $6.02 n_b + 1.76 = 40$:', latex: 'n_b = \\frac{40 - 1.76}{6.02} = 6.35 \\implies \\text{minimum } 7\\text{ bits/sample (telephone uses 8 bits)}' },
          ],
          answer: '(a) 19.82 dB · (b) 6.35 → 7 bits/sample minimum',
        },
        {
          id: 'm2-num-5',
          title: 'Human Voice Digitization Bit Rate & PCM Bandwidth (Slides 4.55 & 4.59)',
          problem: '(a) Digitize human voice ($0$ to $4000\\text{ Hz}$) using $8\\text{ bits/sample}$. Find sampling rate and bit rate. (b) Find minimum channel bandwidth needed for this digitized $4\\text{ kHz}$ signal.',
          steps: [
            { text: '(a) Nyquist sampling rate and bit rate:', latex: 'f_s = 2 \\times 4000 = 8000\\text{ samples/s}, \\qquad N = 8000 \\times 8 = 64{,}000\\text{ bps} = 64\\text{ kbps}' },
            { text: '(b) PCM minimum bandwidth ($n_b = 8, B_{\\text{analog}} = 4\\text{ kHz}$):', latex: 'B_{\\min} = n_b \\times B_{\\text{analog}} = 8 \\times 4\\text{ kHz} = 32\\text{ kHz}' },
          ],
          answer: 'f_s = 8000 samples/s · Bit rate = 64 kbps · B_min = 32 kHz',
        },
      ],
      examQuestions: [
        'Explain Pulse Code Modulation (PCM) with neat block diagrams of PCM Encoder and Decoder. Derive PCM bit rate and minimum bandwidth. (10 Marks)',
        'State Nyquist Sampling Theorem. Explain Ideal, Natural, and Flat-top sampling with diagrams. (6 Marks)',
      ],
    },
    {
      id: 'm2-tx-modes',
      moduleId: 2,
      title: '2.4 Transmission Modes (Parallel & Serial: Async, Sync, Isochronous)',
      syllabusRef: 'Ch. 4.3 · Attached: U-2_GCR.ppt (Slides 4.141–4.154)',
      summary:
        'Parallel transmission vs Serial transmission, and the three serial subclasses: Asynchronous (start/stop bits), Synchronous (unbroken frames), and Isochronous (fixed-rate real-time streams).',
      blocks: [
        {
          heading: 'Parallel vs Serial Transmission',
          bullets: [
            '**Parallel Transmission**: Organizes binary data into $n$-bit groups and uses **$n$ separate wires** to send all $n$ bits simultaneously on each clock tick (e.g., $n = 8$ wires bundled in a cable). **Advantage**: Speed (increases transfer speed by factor $n$). **Disadvantage**: High cost of $n$ lines → limited to **short distances** (inside computers/buses).',
            '**Serial Transmission**: Sends **1 bit at a time** over a **single communication channel**. **Advantage**: Reduces wiring cost by roughly a factor of $n$ → ideal for long distances. Requires **Parallel-to-Serial** converter at sender and **Serial-to-Parallel** converter at receiver.',
          ],
        },
        {
          heading: 'Three Subclasses of Serial Transmission',
          items: [
            {
              badge: '1',
              title: 'Asynchronous Serial Transmission',
              meta: 'Start Bit (0) + Stop Bit (1) · Variable Gaps',
              summary:
                'In asynchronous transmission, the exact timing between bytes does not matter; instead, sender and receiver agree on special bit markers that announce the beginning and end of every single byte.',
              points: [
                'Each 8-bit byte is wrapped with an extra **Start bit (`0`)** at the front and **one or more Stop bits (`1`)** at the end (sending at least 10 bits per byte), and variable idle gaps are allowed whenever there is nothing to send.',
                'Adding start/stop bits and gaps makes it slower than synchronous transmission, yet it is cheap and ideal for low-speed bursty input—such as a **keyboard connected to a computer**, where a person types with unpredictable pauses between characters.',
              ],
            },
            {
              badge: '2',
              title: 'Synchronous Serial Transmission',
              meta: 'Unbroken Multi-Byte Frames',
              summary:
                'In synchronous transmission, the bit stream is combined into longer **frames** containing multiple bytes sent back-to-back with **no start/stop bits and no gaps** between bytes.',
              points: [
                'The receiver simply counts arriving bits strictly in groups of 8 to separate bytes, while byte synchronization is handled by the Data-Link layer (any idle pauses between separate bursts are filled with a special idle pattern).',
                'Because start/stop overhead is eliminated, synchronous transmission is much faster and is widely used for **high-speed computer-to-computer data transfer**, though uneven gaps can still occur between separate frames.',
              ],
            },
            {
              badge: '3',
              title: 'Isochronous Serial Transmission',
              meta: 'Fixed Rate · Zero Jitter',
              summary:
                'Isochronous transmission removes even the uneven delays between frames by synchronizing the **entire bit stream** so data arrives at a **guaranteed constant rate**.',
              points: [
                'By guaranteeing steady delivery with zero jitter, it is essential for **real-time audio and video** streams—for example, broadcast TV that strictly requires 30 frames per second.',
              ],
            },
          ],
          diagrams: [
            {
              id: 'fig-4-35-tx-modes',
              figureCode: 'Slides 4.149 & 4.152',
              title: 'Parallel, Asynchronous Serial (Start/Stop Bits) & Synchronous Serial Transmission',
              marksHint: 'Common 6M Q',
              examChecklist: [
                'Parallel: n=8 wires carrying 8 bits simultaneously between Sender and Receiver',
                'Asynchronous: Show Start bit (0) on right (first sent), 8-bit Data, Stop bit (1) on left, and labeled "Gaps between data units"',
                'Synchronous: Continuous multi-byte Frames flowing smoothly without start/stop bits',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'm2-d2a',
      moduleId: 2,
      title: '2.5 Analog Transmission: Digital-to-Analog Conversion (ASK, FSK, PSK, QAM)',
      syllabusRef: 'Ch. 5.1 · Attached: U-2_GCR.ppt (Slides 4.104–4.140)',
      summary:
        'Modulating a sine-wave carrier’s amplitude, frequency, phase, or both: Binary ASK (OOK), Binary & Multilevel FSK (coherent/noncoherent), Binary PSK, Quadrature PSK (QPSK), Constellation Diagrams, and QAM.',
      blocks: [
        {
          heading: 'Digital-to-Analog Modulation Mechanisms (Figures 5.1 & 5.2)',
          paragraphs: [
            'Digital-to-analog conversion alters one or more of the three characteristics of a carrier sine wave (**Amplitude**, **Frequency**, **Phase**) based on digital data: **ASK** (varies amplitude), **FSK** (varies frequency), **PSK** (varies phase), and **QAM** (varies BOTH amplitude and phase — the dominant modern method).',
          ],
        },
        {
          heading: '1. Amplitude Shift Keying — Binary ASK / OOK (Figures 5.3 & 5.4)',
          bullets: [
            'Carrier amplitude varies while frequency and phase stay constant. In **Binary ASK (BASK) / On-Off Keying (OOK)**: Bit `1` = full carrier amplitude, Bit `0` = zero amplitude.',
            '**Implementation**: Multiply a **Unipolar NRZ** signal (`1 V` / `0 V`) by a carrier oscillator ($f_c$).',
            '**Bandwidth**: $B = (1 + d) \\times S$, where $0 \\le d \\le 1$ depends on modulation/filtering (so $B_{\\min} = S$, $B_{\\max} = 2S$), centered at carrier frequency $f_c$.',
          ],
          diagrams: [
            {
              id: 'fig-5-3-ask',
              figureCode: 'Figure 5.3',
              title: 'Binary ASK (On-Off Keying) Waveform & Bandwidth',
              marksHint: 'Common 4M Diagram',
              examChecklist: [
                'Draw bitstream 1 0 1 1 0 with carrier present for 1 and flat 0 V for 0',
                'Label Bandwidth B = (1 + d)S centered at f_c',
              ],
            },
          ],
        },
        {
          heading: '2. Frequency Shift Keying — BFSK & Multilevel FSK (Figures 5.6 & 5.7)',
          bullets: [
            '**Binary FSK (BFSK)**: Varies carrier frequency between $f_1$ (for bit `0`) and $f_2$ (for bit `1`), separated by $2\\Delta f$ around midpoint $f_c$. Amplitude and phase stay constant.',
            '**Implementation**: **Noncoherent BFSK** treats it as two ASK modulators (phase may jump abruptly at bit boundary). **Coherent BFSK** uses a single **Voltage-Controlled Oscillator (VCO)** fed by Unipolar NRZ so phase stays continuous across boundaries.',
            '**Bandwidth**: Think of BFSK as two ASK bands spaced by $2\\Delta f$: $B = (1 + d)S + 2\\Delta f$. For **Multilevel FSK (MFSK)** with $L$ frequencies (e.g., 4 frequencies for 2 bits, 8 for 3 bits) with minimum $2\\Delta f = S$: $B = (1 + d)S + (L-1)2\\Delta f \\approx L \\times S$.',
          ],
          diagrams: [
            {
              id: 'fig-5-6-bfsk',
              figureCode: 'Figure 5.6',
              title: 'Binary FSK (BFSK) Waveform & Bandwidth Formula',
              marksHint: 'Common 4M Diagram',
              examChecklist: [
                'Show higher carrier frequency f₂ for bit 1 and lower carrier frequency f₁ for bit 0',
                'Label Bandwidth B = (1 + d)S + 2Δf',
              ],
            },
          ],
        },
        {
          heading: '3. Phase Shift Keying — BPSK & QPSK (Figures 5.9, 5.10 & 5.11)',
          bullets: [
            '**Binary PSK (BPSK)**: Two phases — **`0°` for bit `1`**, **`180°` for bit `0`**. Implemented by multiplying a **Polar NRZ** signal (`+1 V` / `−1 V`) by the carrier oscillator.',
            '**Advantages of PSK**: **Less susceptible to noise than ASK** (noise alters amplitude easily, phase much harder); **requires less bandwidth than FSK** (same $B = (1+d)S$ as ASK, no separation guard gap needed). Requires more sophisticated phase-detection hardware.',
            '**Quadrature PSK (QPSK)**: Sends **2 bits per signal element ($r = 2, L = 4$)**, halving the baud rate and bandwidth! Incoming bits go through a **serial-to-parallel (2/1) converter** feeding two separate BPSK modulators: one **In-phase (I)** and one **Quadrature (Q, shifted 90°)**. Summing both yields 4 phases: **`45°` (`11`), `135°` (`01`), `−135°` (`00`), `−45°` (`10`)** with amplitude $\\sqrt{2}$.',
          ],
          diagrams: [
            {
              id: 'fig-5-9-psk-qpsk',
              figureCode: 'Figures 5.9 & 5.11',
              title: 'Binary PSK (BPSK) Waveform & QPSK Modulator Architecture',
              marksHint: 'High-Yield 6M–8M Q',
              examChecklist: [
                'BPSK: Show 0° phase for bit 1 and 180° inverted phase for bit 0',
                'QPSK block diagram: Serial-to-parallel 2/1 converter → I multiplier (0°) + Q multiplier (90° phase shift) → Summer (Σ)',
              ],
            },
          ],
        },
        {
          heading: '4. Constellation Diagrams & QAM (Figures 5.12, 5.13 & 5.14)',
          bullets: [
            '**Constellation Diagram**: Plots each signal element as a dot on two orthogonal axes: **X-axis = In-phase (I) carrier amplitude**, **Y-axis = Quadrature (Q) carrier amplitude**. Vector length from origin = peak amplitude; angle with X-axis = phase.',
            '**ASK (OOK)**: Two dots on X-axis at `(0, 0)` for `0` and `(1, 0)` for `1`. **BPSK**: Two dots on X-axis at `(-1, 0)` for `0` and `(+1, 0)` for `1`. **QPSK**: Four dots at 45°, 135°, −135°, −45°.',
            '**Quadrature Amplitude Modulation (QAM)**: Combines **ASK + PSK** using both I and Q carriers at multiple amplitude levels to overcome PSK’s small-phase-difference hardware limit. Examples: **4-QAM** (unipolar, polar = QPSK, two-positive levels) and **16-QAM** (4×4 grid, 4 bits/symbol). Minimum bandwidth is same as ASK/PSK: $B = (1+d)S$.',
          ],
          formulas: [
            { label: 'ASK, BPSK, QPSK & QAM Bandwidth', latex: 'B = (1 + d) \\times S = (1 + d) \\times N \\times \\frac{1}{r}' },
            { label: 'BFSK & Multilevel FSK Bandwidth', latex: 'B_{\\text{BFSK}} = (1 + d)S + 2\\Delta f, \\qquad B_{\\text{MFSK}} = (1 + d)S + (L - 1)2\\Delta f \\to L \\times S' },
          ],
          diagrams: [
            {
              id: 'fig-5-13-constellations',
              figureCode: 'Figures 5.12, 5.13 & 5.14',
              title: 'Constellation Diagrams: Concept, ASK (OOK), BPSK, QPSK, 4-QAM & 16-QAM',
              marksHint: 'Common 6M Q',
              examChecklist: [
                'Label X (In-phase carrier) and Y (Quadrature carrier) axes, vector Length = amplitude, Angle = phase',
                'ASK dots at (0,0) and (1,0); BPSK dots at (-1,0) and (1,0)',
                'QPSK 4 quadrant dots (11, 01, 00, 10); 16-QAM symmetric 4×4 grid',
              ],
            },
          ],
        },
      ],
      numericals: [
        {
          id: 'm2-num-6',
          title: 'ASK & FSK Carrier Frequency and Bit Rate (Examples 5.3 & Slide 4.119)',
          problem: 'Available bandwidth is $100\\text{ kHz}$ spanning $200$ to $300\\text{ kHz}$ with $d = 1$. Find carrier frequency and bit rate for (a) Binary ASK, and (b) Binary FSK with $2\\Delta f = 50\\text{ kHz}$.',
          steps: [
            { text: 'Midpoint carrier frequency for both:', latex: 'f_c = \\frac{200 + 300}{2} = 250\\text{ kHz}' },
            { text: '(a) For ASK ($r=1, d=1$):', latex: 'B = (1 + d)S = 2N = 100\\text{ kHz} \\implies N = 50\\text{ kbps}' },
            { text: '(b) For BFSK ($r=1, d=1, 2\\Delta f = 50\\text{ kHz}$):', latex: 'B = (1 + 1)S + 50 = 100 \\implies 2S = 50\\text{ kHz} \\implies S = 25\\text{ kbaud} \\implies N = 25\\text{ kbps}' },
          ],
          answer: 'f_c = 250 kHz · ASK: N = 50 kbps · FSK: N = 25 kbps',
        },
        {
          id: 'm2-num-7',
          title: 'QPSK Bandwidth Calculation (Example 5.7 — Slide 4.130)',
          problem: 'Find the bandwidth for a signal transmitting at $12\\text{ Mbps}$ using QPSK with $d = 0$.',
          given: ['$N = 12\\text{ Mbps}$', 'QPSK has $r = 2$ bits/signal element', '$d = 0$'],
          steps: [
            { text: 'Calculate baud rate $S$:', latex: 'S = N \\times \\frac{1}{r} = 12\\text{ Mbps} \\times \\frac{1}{2} = 6\\text{ Mbaud}' },
            { text: 'Calculate bandwidth with $d = 0$:', latex: 'B = (1 + 0) \\times S = 6\\text{ MHz}' },
          ],
          answer: 'S = 6 Mbaud, B = 6 MHz',
        },
      ],
      examQuestions: [
        'Explain ASK, BFSK, BPSK, and QPSK with waveforms, implementation block diagrams, bandwidth formulas, and constellation diagrams. (10 Marks)',
        'What is a constellation diagram? Draw constellation diagrams for ASK (OOK), BPSK, QPSK, and 16-QAM. (6 Marks)',
      ],
    },
  ],
};
