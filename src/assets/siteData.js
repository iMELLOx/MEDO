import {
  Activity,
  Bot,
  BrainCircuit,
  Cable,
  Cpu,
  Gauge,
  HandMetal,
  LayoutDashboard,
  Mic,
  Orbit,
  Radar,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Waves,
} from 'lucide-react';

export const navigation = [
  { label: 'Protocol', path: '/' },
  { label: 'Home', path: '/home' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Hardware', path: '/hardware' },
  { label: 'Recognition', path: '/recognition' },
];

export const teamMembers = [
  'Maha Elsayed',
  'Rady Mohamed',
  'Mohamed Elsayed',
  'Mahmoud Diaa',
  'Gamal Mohamed',
];

export const heroMetrics = [
  { value: '60,000', label: 'Training Images' },
  { value: '98.4%', label: 'Recognition Confidence' },
  { value: '<30ms', label: 'Inference Latency' },
];

export const protocolLayers = [
  {
    title: 'Kinetic Capture',
    description:
      'Computer vision tracks hand shape, position, and movement in real time with cinematic visual feedback.',
    icon: Waves,
  },
  {
    title: 'Neural Mapping',
    description:
      'A Python AI model converts gestures into contextual sign predictions powered by a 60,000-image dataset.',
    icon: BrainCircuit,
  },
  {
    title: 'Voice + Action',
    description:
      'Outputs are translated into readable text, synthesized voice, and device commands for smooth communication.',
    icon: Mic,
  },
];

export const systemHighlights = [
  {
    title: 'Protocol Security',
    description:
      'Private processing layers and clean edge-friendly architecture keep recognition sessions reliable.',
    icon: ShieldCheck,
  },
  {
    title: 'Realtime Engine',
    description:
      'Fast detection loops keep the interface feeling immediate across web, desktop, and hardware surfaces.',
    icon: Gauge,
  },
  {
    title: 'Adaptive Modules',
    description:
      'The product scales from educational tools to assistive communication stations and operator dashboards.',
    icon: Orbit,
  },
];

export const homeFeatureCards = [
  {
    title: 'Live Translation',
    description: 'Detect signs on the fly and project them as text and voice with a high-clarity HUD.',
    icon: Radar,
  },
  {
    title: 'Smart Assistance',
    description: 'Guide conversations with adaptive prompts, confidence indicators, and system recommendations.',
    icon: Bot,
  },
  {
    title: 'Unified Experience',
    description: 'Keep the same visual language across mobile, browser, desktop, and custom device surfaces.',
    icon: Sparkles,
  },
];

export const dashboardStats = [
  { title: 'Gesture Count', value: '1,284', detail: '+12% from last session', icon: Activity },
  { title: 'System Latency', value: '12ms', detail: 'Optimized recognition path', icon: Gauge },
  { title: 'Accuracy Rate', value: '98.4%', detail: 'High confidence response loop', icon: Cpu },
  { title: 'Active Mode', value: 'Drawing', detail: 'Gesture canvas module running', icon: LayoutDashboard },
];

export const controlModes = [
  {
    title: 'Mouse Control',
    status: 'Standby',
    description: 'Precision cursor motion and selection through tracked gestures.',
  },
  {
    title: 'Drawing Canvas',
    status: 'Active',
    description: 'Use mid-air movement to sketch, annotate, and mark interactive scenes.',
  },
  {
    title: 'Live Translation',
    status: 'Ready',
    description: 'Turn signs into readable output and speech during active communication sessions.',
  },
];

export const hardwareStacks = [
  {
    title: 'Flutter Mobile App',
    description: 'Portable live camera translation, guided prompts, and voice playback in a pocket-first experience.',
    icon: Smartphone,
  },
  {
    title: 'Python Desktop Core',
    description: 'Operator dashboards, camera tuning, analytics panels, and session orchestration for labs and kiosks.',
    icon: Cpu,
  },
  {
    title: 'Smart Glove Bridge',
    description: 'Sensor-assisted recognition expands capture quality where camera-only input needs reinforcement.',
    icon: HandMetal,
  },
  {
    title: 'Device Connectivity',
    description: 'A hardware abstraction layer keeps sensors, screens, and embedded controllers in sync.',
    icon: Cable,
  },
];

export const lexicon = [
  ['أ', 'Alif'],
  ['ب', 'Ba'],
  ['ت', 'Ta'],
  ['ث', 'Tha'],
  ['ج', 'Jeem'],
  ['ح', 'Haa'],
  ['خ', 'Khaa'],
  ['د', 'Dal'],
  ['ذ', 'Thal'],
  ['ر', 'Ra'],
  ['ز', 'Zay'],
  ['س', 'Seen'],
];
