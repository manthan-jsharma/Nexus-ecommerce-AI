"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { AskAIModal } from "./ask-ai-modal"
import { NewCampaignModal } from "./new-campaign-modal"
import { NotificationsModal } from "./notifications-modal"
import { OptimizationsModal } from "./optimizations-modal"
import { SegmentsModal } from "./segments-modal"
import { SettingsModal } from "./settings-modal"
import { NewItemModal } from "./new-item-modal"
import { SearchModal } from "./search-modal"
import { WhiteLabelModal } from "./white-label-modal"
import { ReportModal } from "./report-modal"
import { ReviewSuggestionsModal } from "./review-suggestions-modal"
import { ABTestModal } from "./ab-test-modal"
import { ApplyOptimizationsModal } from "./apply-optimizations-modal"
import { ViewTemplatesModal } from "./view-templates-modal"

export type ModalType =
  | "ask-ai"
  | "new-campaign"
  | "notifications"
  | "optimizations"
  | "segments"
  | "settings"
  | "new-item"
  | "new-ad"
  | "new-flow"
  | "new-sms"
  | "new-ticket"
  | "new-report"
  | "add-product"
  | "new-workflow"
  | "search"
  | "white-label"
  | "review-changes"
  | "view-report"
  | "review-suggestions"
  | "ab-test"
  | "apply-optimizations"
  | "view-templates"
  | null

interface ModalContextType {
  openModal: (type: ModalType, data?: Record<string, unknown>) => void
  closeModal: () => void
  modalData: Record<string, unknown>
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) throw new Error("useModal must be used within ModalProvider")
  return context
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [modalData, setModalData] = useState<Record<string, unknown>>({})

  const openModal = (type: ModalType, data: Record<string, unknown> = {}) => {
    setModalData(data)
    setActiveModal(type)
  }

  const closeModal = () => {
    setActiveModal(null)
    setModalData({})
  }

  return (
    <ModalContext.Provider value={{ openModal, closeModal, modalData }}>
      {children}

      <AskAIModal isOpen={activeModal === "ask-ai"} onClose={closeModal} />
      <NewCampaignModal isOpen={activeModal === "new-campaign"} onClose={closeModal} />
      <NotificationsModal isOpen={activeModal === "notifications"} onClose={closeModal} />
      <OptimizationsModal
        isOpen={activeModal === "optimizations" || activeModal === "review-changes"}
        onClose={closeModal}
      />
      <SegmentsModal isOpen={activeModal === "segments"} onClose={closeModal} />
      <SettingsModal isOpen={activeModal === "settings"} onClose={closeModal} />
      <SearchModal isOpen={activeModal === "search"} onClose={closeModal} />
      <WhiteLabelModal isOpen={activeModal === "white-label"} onClose={closeModal} />
      <ReportModal isOpen={activeModal === "view-report"} onClose={closeModal} data={modalData} />
      <ReviewSuggestionsModal isOpen={activeModal === "review-suggestions"} onClose={closeModal} data={modalData} />
      <ABTestModal isOpen={activeModal === "ab-test"} onClose={closeModal} data={modalData} />
      <ApplyOptimizationsModal isOpen={activeModal === "apply-optimizations"} onClose={closeModal} data={modalData} />
      <ViewTemplatesModal isOpen={activeModal === "view-templates"} onClose={closeModal} data={modalData} />

      <NewItemModal
        isOpen={[
          "new-item",
          "new-ad",
          "new-flow",
          "new-sms",
          "new-ticket",
          "new-report",
          "add-product",
          "new-workflow",
        ].includes(activeModal as string)}
        onClose={closeModal}
        type={activeModal as string}
        data={modalData}
      />
    </ModalContext.Provider>
  )
}
