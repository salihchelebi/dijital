import { useEffect } from 'react';
import { useLocation } from 'wouter';

export default function MarketplacePage() {
  const [, navigate] = useLocation();
  useEffect(() => { navigate('/categories'); }, []);
  return null;
}
