import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ModalPayload, ModalType, ToastState, ToastType } from "../../types";

interface UiState {
  activeSection: string;
  isMobileMenuOpen: boolean;
  activeModal: ModalType;
  modalPayload: ModalPayload | null;
  toast: ToastState;
}

const initialState: UiState = {
  activeSection: "index",
  isMobileMenuOpen: false,
  activeModal: null,
  modalPayload: null,
  toast: {
    visible: false,
    message: "",
    type: "info",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.isMobileMenuOpen = action.payload;
    },
    openModal(
      state,
      action: PayloadAction<{ modal: Exclude<ModalType, null>; payload?: ModalPayload }>
    ) {
      state.activeModal = action.payload.modal;
      state.modalPayload = action.payload.payload ?? null;
      state.isMobileMenuOpen = false;
    },
    closeModal(state) {
      state.activeModal = null;
      state.modalPayload = null;
    },
    showToast(state, action: PayloadAction<{ message: string; type?: ToastType }>) {
      state.toast = {
        visible: true,
        message: action.payload.message,
        type: action.payload.type ?? "success",
      };
    },
    hideToast(state) {
      state.toast.visible = false;
    },
  },
});

export const {
  setActiveSection,
  toggleMobileMenu,
  setMobileMenuOpen,
  openModal,
  closeModal,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
