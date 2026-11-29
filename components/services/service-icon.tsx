import {
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutTemplate,
  Palette,
  Smartphone,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';
import type { ServiceIconName } from '@/data/services';

const icons: Record<ServiceIconName, LucideIcon> = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  palette: Palette,
  'layout-template': LayoutTemplate,
  cpu: Cpu,
};

/** Renders the lucide icon for a service `icon` key from `data/services.ts`. */
export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden {...props} />;
}
