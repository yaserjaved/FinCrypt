import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { KYCStatus } from '../components/kyc/KYCStatus';

interface KYCState {
  status: KYCStatus;
  setStatus: (status: KYCStatus) => void;
}

export const useKYCStore = create<KYCState>()(
  persist(
    (set) => ({
      status: KYCStatus.NOT_STARTED,
      setStatus: (status) => set({ status }),
    }),
    {
      name: 'kyc-storage',
    }
  )
);