"use client";
import { useEffect, useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import KharchaTrackerAdvanced from './KharchaTrackerAdvanced';

export default function KharchaTrackerPage() {
  const { data: session, status } = useSession();
  const [initialData, setInitialData] = useState<any>(null);
  const [dataVersion, setDataVersion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const hasEditedRef = useRef(false);

  useEffect(() => {
    if (status === 'loading') return;

    let cancelled = false;
    const userId = session?.user?.id || 'guest';
    const storageKey = `kharcha_tracker_data_${userId}`;

    let saved: string | null = null;
    let localData: any = {};
    try {
      saved = localStorage.getItem(storageKey);
      if (saved) {
        localData = JSON.parse(saved) || {};
      }
    } catch {
      localData = {};
    }

    // Defer initial synchronous state update out of the effect body to satisfy React 19 lint rules
    Promise.resolve().then(() => {
      if (cancelled) return;
      setInitialData(localData);
      setIsLoading(false);
    });

    // Sync from server in background
    fetch('/api/hisaab/personal')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (cancelled || hasEditedRef.current) return;
        const serverData = data?.data;
        if (serverData) {
          const localTime = localData.last_updated || 0;
          const serverTime = serverData.last_updated || 0;

          const localCount = (localData.expenses?.length || 0) + (localData.incomes?.length || 0);
          const serverCount = (serverData.expenses?.length || 0) + (serverData.incomes?.length || 0);

          let preferServer = false;
          if (!saved || Object.keys(localData).length === 0) {
            preferServer = true;
          } else if (serverCount > 0 && localCount === 0) {
            preferServer = true;
          } else if (serverTime > localTime) {
            preferServer = true;
          } else if (!localData.last_updated && serverCount > localCount) {
            preferServer = true;
          }

          // Use server data if it's explicitly newer or more populated
          if (preferServer) {
            setInitialData(serverData);
            setDataVersion(v => v + 1);
            try {
              localStorage.setItem(storageKey, JSON.stringify(serverData));
            } catch { }
          }
        }
      })
      .catch(err => {
        console.error('Failed to sync personal expenses from server', err);
      });

    return () => {
      cancelled = true;
    };
  }, [session?.user?.id, status]);

  const handleChange = (data: any) => {
    hasEditedRef.current = true;
    const userId = session?.user?.id || 'guest';
    const storageKey = `kharcha_tracker_data_${userId}`;
    const dataWithTime = { ...data, last_updated: Date.now() };
    try {
      localStorage.setItem(storageKey, JSON.stringify(dataWithTime));
    } catch { }

    // Sync to server
    fetch('/api/hisaab/personal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataWithTime)
    }).catch(err => console.error('Failed to save personal expenses to server', err));
  };

  if (status === 'loading' || isLoading || !initialData) {
    return (
      <div className="w-full h-screen bg-[#0b1224] flex items-center justify-center">
        <div className="text-white opacity-50">Loading data...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-screen bg-[#0b1224] p-0 md:p-4">
      <KharchaTrackerAdvanced key={dataVersion} initialData={initialData} onChange={handleChange} />
    </div>
  );
}
