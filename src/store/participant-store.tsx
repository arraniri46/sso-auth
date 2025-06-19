import { ParticipantDetailByBookingCodeResponse } from '@/interfaces/participant/participant-response'
import { create } from 'zustand'

type ParticipantStore = {
  participantDetail: ParticipantDetailByBookingCodeResponse | null
  setParticipantDetail: (participantDetail: ParticipantDetailByBookingCodeResponse | null) => void
  isParticipantDetailLoading: boolean
  setIsParticipantDetailLoading: (isParticipantDetailLoading: boolean) => void
}

export const participantStore = create<ParticipantStore>()((set) => ({
  participantDetail: {} as ParticipantDetailByBookingCodeResponse,
  setParticipantDetail: (participantDetail: ParticipantDetailByBookingCodeResponse | null) =>
    set({ participantDetail }),
  isParticipantDetailLoading: false,
  setIsParticipantDetailLoading: (isParticipantDetailLoading: boolean) =>
    set({ isParticipantDetailLoading }),
}))
