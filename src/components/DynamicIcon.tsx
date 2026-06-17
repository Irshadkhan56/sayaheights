import React from 'react';
import * as Icons from 'lucide-react';

export default function DynamicIcon({ name, className }) {
  // Retrieve the matching icon from Lucide, or fallback to HelpCircle
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}
