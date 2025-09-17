
'use client';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { call } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Wallet() {
  const [user] = useAuthState(auth);
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      setBalance(null);
      return;
    }
    const unsub = onSnapshot(doc(db, 'users', user.uid, 'wallet', 'wallet'), (snap) => {
      setBalance(snap.exists() ? (snap.data().balance ?? 0) : 0);
    });
    return () => unsub();
  }, [user]);

  const buyPlan = async (priceId: string, planName: string) => {
    setLoading(planName);
    try {
      const { data }: any = await call('createStripeCheckout')({
        priceId,
        mode: 'payment',
        successUrl: window.location.origin + '/dashboard?purchase_success=true',
        cancelUrl: window.location.href,
      });
      window.location.href = data.url;
    } catch (e: any) {
        toast({
            title: "Purchase failed",
            description: e.message,
            variant: "destructive"
        })
        setLoading(null);
    }
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          Credits: {typeof balance === 'number' ? balance : <Loader2 className="animate-spin" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>Buy Credits</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => buyPlan('price_1PgR0GRxS3M3B7F9h9f9f9f9', 'basic')} disabled={!!loading}>
          {loading === 'basic' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy Basic (10 credits)</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => buyPlan('price_1PgR1ARxS3M3B7F9j5R8fQ4Q', 'standard')} disabled={!!loading}>
          {loading === 'standard' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy Standard (50 credits)</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => buyPlan('price_1PgR2BRxS3M3B7F9k5R8fQ4Q', 'premium')} disabled={!!loading}>
          {loading === 'premium' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy Premium (200 credits)</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
