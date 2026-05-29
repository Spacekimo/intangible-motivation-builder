import React from 'react';
import { Button } from '@/components/ui/button';
import { Coffee } from 'lucide-react';

export const BuyMeCoffeeButton: React.FC = () => {
  return (
    <Button 
      variant="outline" 
      size="default" 
      className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white font-medium shadow-md"
      onClick={() => window.open('https://buymeacoffee.com/maratkee', '_blank')}
    >
      <Coffee className="w-5 h-5" />
      Buy Me a Coffee
    </Button>
  );
};
