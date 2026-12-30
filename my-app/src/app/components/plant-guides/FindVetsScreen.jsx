'use client';

import { useEffect } from 'react';

// One doctor list and one booking system: see /find-vet-doctors
export const FindVetsScreen = () => {
  useEffect(() => {
    window.location.replace('/find-vet-doctors');
  }, []);
  return <p className="p-10 text-center">Opening Find Vet Doctors…</p>;
};
