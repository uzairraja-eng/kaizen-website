import {
  Activity,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Globe2,
  Headphones,
  Laptop,
  LifeBuoy,
  LockKeyhole,
  Network,
  PhoneCall,
  Rocket,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Users2,
  Wifi,
  Zap,
} from "lucide-react";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    title: "IT Hardware Outsourcing",
    description:
      "Procurement, lifecycle planning, device readiness, and distributed hardware support.",
    icon: Cpu,
  },
  {
    title: "Software Development",
    description:
      "Custom business systems, integrations, SaaS platforms, and secure product engineering.",
    icon: Code2,
  },
  {
    title: "Web Development",
    description:
      "High-performance websites, portals, dashboards, and conversion-focused digital platforms.",
    icon: Laptop,
  },
  {
    title: "Mobile App Development",
    description:
      "Native-quality iOS and Android applications for customers, teams, and field operations.",
    icon: Smartphone,
  },
  {
    title: "Cloud Solutions",
    description:
      "Cloud migration, DevOps foundations, hosting architecture, and managed optimization.",
    icon: Cloud,
  },
  {
    title: "Technical Support",
    description:
      "Responsive remote support, helpdesk operations, escalation handling, and user care.",
    icon: Headphones,
  },
  {
    title: "Network Solutions",
    description:
      "Secure connectivity, enterprise networks, VPN architecture, and performance tuning.",
    icon: Wifi,
  },
  {
    title: "Infrastructure Management",
    description:
      "Servers, endpoints, identity, storage, continuity, and operational governance.",
    icon: ServerCog,
  },
  {
    title: "System Monitoring",
    description:
      "Proactive monitoring, alerts, uptime visibility, and incident prevention workflows.",
    icon: Activity,
  },
];

export const strengths = [
  { title: "Global Reach", icon: Globe2 },
  { title: "Experienced Team", icon: Users2 },
  { title: "Arctic Region Coverage", icon: Activity },
  { title: "Fast Technical Support", icon: Zap },
  { title: "Secure IT Solutions", icon: ShieldCheck },
  { title: "Scalable Systems", icon: Boxes },
  { title: "Client Satisfaction", icon: CheckCircle2 },
  { title: "24/7 Assistance", icon: LifeBuoy },
  { title: "Resilient Delivery", icon: LockKeyhole },
];

export const projects = [
  {
    title: "Software Systems",
    category: "Custom platforms",
    description:
      "Workflow automation, secure portals, internal business systems, and reporting products.",
    metrics: "42% faster operations",
  },
  {
    title: "Enterprise Solutions",
    category: "Infrastructure + apps",
    description:
      "Integrated enterprise stacks that connect identity, cloud, support, and business tools.",
    metrics: "99.9% service visibility",
  },
  {
    title: "Mobile Apps",
    category: "Cross-platform delivery",
    description:
      "Polished mobile experiences for service teams, customer portals, and field workflows.",
    metrics: "3x quicker field updates",
  },
  {
    title: "IT Infrastructure Projects",
    category: "Managed technology",
    description:
      "Multi-region hardware programs, network rollouts, monitoring, and managed support.",
    metrics: "24/7 operating coverage",
  },
];

export const testimonials = [
  {
    quote:
      "Kaizen Outsourcing gave us a dependable global support layer and delivered a clean software platform without slowing our internal teams.",
    name: "Maya Chen",
    role: "Operations Director, FinTech Group",
  },
  {
    quote:
      "Their infrastructure team handled our rollout with impressive discipline. Communication was clear, technical depth was strong, and support stayed fast.",
    name: "Daniel Reeves",
    role: "Head of IT, Manufacturing Enterprise",
  },
  {
    quote:
      "From cloud architecture to web development, Kaizen felt like an extension of our own team. Professional, responsive, and genuinely reliable.",
    name: "Amara Ndlovu",
    role: "Founder, Digital Services Company",
  },
];

export const stats = [
  { value: "40+", label: "Regions supported" },
  { value: "24/7", label: "Technical coverage" },
  { value: "99.9%", label: "Monitoring focus" },
  { value: "10+", label: "Service disciplines" },
];

export const aboutCapabilities = [
  "Hardware Outsourcing",
  "Remote IT Support",
  "Infrastructure Management",
  "Software Development",
  "Mobile & Web Solutions",
  "Technical Consulting",
];

export const contactDetails = {
  email: "info@kaizenoutsourcing.com",
  whatsapp: "https://wa.me/923001234567",
  office: "Global delivery office with remote-first support coverage",
  phoneLabel: "+92 300 1234567",
  phoneIcon: PhoneCall,
  launchIcon: Rocket,
  networkIcon: Network,
};
