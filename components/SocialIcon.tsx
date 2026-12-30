import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Globe,
} from 'lucide-react';
import type { SocialIconName } from '@/lib/site-data';

export function SocialIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: SocialIconName;
  className?: string;
}) {
  switch (name) {
    case 'facebook':
      return <Facebook className={className} aria-hidden="true" />;
    case 'twitter':
      return <Twitter className={className} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
  }
}
