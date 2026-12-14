import { create } from 'zustand'

import type {
  AlertRecord,
} from '../types/alert.types'

import type {
  MonitoringSession,
  SimulationPacket,
} from '../../live-monitoring/types/monitoring.types'

interface AlertState {
  alerts: AlertRecord[]

  captureAlert: (
    packet: SimulationPacket,
    session: MonitoringSession,
  ) => void

  markAsRead: (id: string) => void

  markAllAsRead: () => void

  markAsReviewed: (
    id: string,
    note?: string,
  ) => void

  dismissAlert: (
    id: string,
    note?: string,
  ) => void

  reopenAlert: (id: string) => void
}

export const useAlertStore =
  create<AlertState>((set) => ({
    alerts: [],

    captureAlert: (packet, session) => {
      const alert = packet.alert

      if (!alert || !session.id) {
        return
      }

      if (
        alert.segmentId !== packet.transcript.segmentId ||
        alert.segmentId !== packet.frame.segmentId ||
        alert.segmentId !== packet.analysis.segmentId
      ) {
        return
      }

      set((state) => {
        const duplicate = state.alerts.some(
          (item) => item.id === alert.id,
        )

        if (duplicate) {
          return state
        }

        const record: AlertRecord = {
          id: alert.id,

          sessionId: session.id,
          segmentId: alert.segmentId,

          deviceName: session.deviceName,
          mode: session.mode,

          title: alert.title,
          category: alert.category,
          riskLevel: alert.riskLevel,

          timestamp: alert.timestamp,

          readStatus: 'unread',
          reviewStatus: 'pending',

          readAt: null,
          reviewedAt: null,

          reviewNote: '',

          evidence: {
            transcript: {
              ...packet.transcript,
            },

            frame: {
              ...packet.frame,
            },

            analysis: {
              ...packet.analysis,
            },
          },
        }

        return {
          alerts: [
            record,
            ...state.alerts,
          ],
        }
      })
    },

    markAsRead: (id) =>
      set((state) => ({
        alerts: state.alerts.map((alert) => {
          if (
            alert.id !== id ||
            alert.readStatus === 'read'
          ) {
            return alert
          }

          return {
            ...alert,

            readStatus: 'read',
            readAt: new Date().toISOString(),
          }
        }),
      })),

    markAllAsRead: () =>
      set((state) => {
        const timestamp =
          new Date().toISOString()

        return {
          alerts: state.alerts.map((alert) =>
            alert.readStatus === 'read'
              ? alert
              : {
                  ...alert,

                  readStatus: 'read',
                  readAt: timestamp,
                },
          ),
        }
      }),

    markAsReviewed: (id, note = '') =>
      set((state) => {
        const timestamp =
          new Date().toISOString()

        return {
          alerts: state.alerts.map((alert) =>
            alert.id === id
              ? {
                  ...alert,

                  readStatus: 'read',
                  readAt:
                    alert.readAt || timestamp,

                  reviewStatus: 'reviewed',
                  reviewedAt: timestamp,

                  reviewNote: note.trim(),
                }
              : alert,
          ),
        }
      }),

    dismissAlert: (id, note = '') =>
      set((state) => {
        const timestamp =
          new Date().toISOString()

        return {
          alerts: state.alerts.map((alert) =>
            alert.id === id
              ? {
                  ...alert,

                  readStatus: 'read',
                  readAt:
                    alert.readAt || timestamp,

                  reviewStatus: 'dismissed',
                  reviewedAt: timestamp,

                  reviewNote: note.trim(),
                }
              : alert,
          ),
        }
      }),

    reopenAlert: (id) =>
      set((state) => ({
        alerts: state.alerts.map((alert) =>
          alert.id === id
            ? {
                ...alert,

                reviewStatus: 'pending',
                reviewedAt: null,
                reviewNote: '',
              }
            : alert,
        ),
      })),
  }))