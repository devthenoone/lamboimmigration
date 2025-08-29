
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
  const [loading, setLoading] = useState(false);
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

  const buyPack = async (packId: string) => {
    setLoading(true);
    try {
      const { data }: any = await call('createCheckoutSession')({
        packId,
        successUrl: window.location.href,
        cancelUrl: window.location.href,
      });
      window.location.href = data.url;
    } catch (e: any) {
        toast({
            title: "Purchase failed",
            description: e.message,
            variant: "destructive"
        })
    } finally {
      setLoading(false);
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
        <DropdownMenuItem onClick={() => buyPack('starter10')} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy 10 credits</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => buyPack('standard50')} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy 50 credits</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => buyPack('premium200')} disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          <span>Buy 200 credits</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
