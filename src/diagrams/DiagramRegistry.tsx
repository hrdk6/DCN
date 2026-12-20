import React from 'react';
import {
  Fig1_1Components,
  Fig1_2DataFlow,
  Fig1_3Connections,
  Fig1_4Topologies,
  Fig1_16RFC,
  Fig2_4OSIEncap,
  Fig2_16TCPIPAddr,
  Fig3_25Impairments,
  Fig3BdpPipe,
} from './Module1Diagrams';
import {
  Fig4_2Elements,
  FigLineCodingMaster,
  Fig4_21PCM,
  Fig4_26Quant,
  Fig4_35TxModes,
  Fig5ModWaves,
  Fig5_13Constellations,
} from './Module2Diagrams';
import {
  Fig6MuxSuite,
  Fig6SpreadSpectrum,
  Fig8Switching,
  Fig10CRCChecksum,
} from './Module3Diagrams';
import {
  Fig9ARPPacket,
  Fig11StuffingFSM,
  Fig11_20PPP,
  Fig12MacFlows,
  Fig12Controlled,
  Fig18CidrDhcpNat,
} from './Module4Diagrams';
import {
  Fig16WimaxCellular,
  Fig16Satellites,
  Fig19IPv4ICMP,
  Fig19MobileIP,
  Fig22IPv6Suite,
} from './Module5Diagrams';

const REGISTRY: Record<string, React.FC> = {
  'fig-1-1-components': Fig1_1Components,
  'fig-1-2-dataflow': Fig1_2DataFlow,
  'fig-1-3-connections': Fig1_3Connections,
  'fig-1-4-topologies': Fig1_4Topologies,
  'fig-1-16-rfc': Fig1_16RFC,
  'fig-2-4-osi-encap': Fig2_4OSIEncap,
  'fig-2-16-tcpip-addr': Fig2_16TCPIPAddr,
  'fig-3-25-impairments': Fig3_25Impairments,
  'fig-3-bdp-pipe': Fig3BdpPipe,
  'fig-4-2-elements': Fig4_2Elements,
  'fig-line-coding-master': FigLineCodingMaster,
  'fig-4-21-pcm': Fig4_21PCM,
  'fig-4-26-quant': Fig4_26Quant,
  'fig-4-35-tx-modes': Fig4_35TxModes,
  'fig-5-mod-waves': Fig5ModWaves,
  'fig-5-13-constellations': Fig5_13Constellations,
  'fig-6-mux-suite': Fig6MuxSuite,
  'fig-6-ss-fhss-dsss': Fig6SpreadSpectrum,
  'fig-8-switching': Fig8Switching,
  'fig-10-crc-checksum': Fig10CRCChecksum,
  'fig-9-arp-packet': Fig9ARPPacket,
  'fig-11-stuffing-fsm': Fig11StuffingFSM,
  'fig-11-20-ppp': Fig11_20PPP,
  'fig-12-mac-flows': Fig12MacFlows,
  'fig-12-controlled': Fig12Controlled,
  'fig-18-cidr-dhcp-nat': Fig18CidrDhcpNat,
  'fig-16-wimax-cellular': Fig16WimaxCellular,
  'fig-16-satellites': Fig16Satellites,
  'fig-19-ipv4-icmp': Fig19IPv4ICMP,
  'fig-19-mobileip': Fig19MobileIP,
  'fig-22-ipv6-suite': Fig22IPv6Suite,
};

export const DiagramGraphic: React.FC<{ id: string }> = ({ id }) => {
  const Comp = REGISTRY[id];
  if (!Comp) {
    return <div className="py-8 text-center text-xs text-slate-400">Diagram {id}</div>;
  }
  return <Comp />;
};
