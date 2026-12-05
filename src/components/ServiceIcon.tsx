import {
  ClipboardCheck,
  Cog,
  FileCheck2,
  Globe,
  HardHat,
  Headset,
  Layers,
  PackageCheck,
  Plane,
  ShieldCheck,
  Ship,
  Tractor,
  TrendingUp,
  Truck,
  Zap,
  type LucideProps,
} from "lucide-react";
import type {
  CommitmentIcon,
  CoreServiceIcon,
  ProjectServiceIcon,
} from "@/config/site";

export type SiteIconName =
  | CoreServiceIcon
  | CommitmentIcon
  | ProjectServiceIcon;

interface ServiceIconProps extends LucideProps {
  name: SiteIconName;
}

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  switch (name) {
    case "Ship":
      return <Ship {...props} />;
    case "Plane":
      return <Plane {...props} />;
    case "Truck":
      return <Truck {...props} />;
    case "FileCheck2":
      return <FileCheck2 {...props} />;
    case "Layers":
      return <Layers {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "Headset":
      return <Headset {...props} />;
    case "TrendingUp":
      return <TrendingUp {...props} />;
    case "Globe":
      return <Globe {...props} />;
    case "ClipboardCheck":
      return <ClipboardCheck {...props} />;
    case "Cog":
      return <Cog {...props} />;
    case "HardHat":
      return <HardHat {...props} />;
    case "Zap":
      return <Zap {...props} />;
    case "Tractor":
      return <Tractor {...props} />;
    case "PackageCheck":
      return <PackageCheck {...props} />;
  }
}
