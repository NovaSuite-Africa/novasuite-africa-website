import {
  Building,
  Fuel,
  Globe,
  GraduationCap,
  Pill,
  Store,
  Truck,
  Utensils,
  Wrench,
} from 'lucide-react';
import type { ProductItem } from '../data/products';

interface ProductIconProps {
  name: ProductItem['iconName'];
  className?: string;
}

export function ProductIcon({ name, className = 'w-5 h-5' }: ProductIconProps) {
  switch (name) {
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'pill':
      return <Pill className={className} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'fuel':
      return <Fuel className={className} aria-hidden="true" />;
    case 'truck':
      return <Truck className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'building':
      return <Building className={className} aria-hidden="true" />;
  }
}
