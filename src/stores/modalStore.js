import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const useModalStore = create(
  devtools(
    (set, get) => ({
      activeModal: null,
      modalData: null,
      openModal: (modalType, data = null) => {
        set({
          activeModal: modalType,
          modalData: data,
        });
      },

      closeModal: () => {
        set({
          activeModal: null,
          modalData: null,
        });
      },
    }),
    { name: 'modal-store' }
  )
);

export const useActiveModal = () => useModalStore((state) => state.activeModal);
export const useModalData = () => useModalStore((state) => state.modalData);

export const useOpenModal = () => useModalStore((state) => state.openModal);
export const useCloseModal = () => useModalStore((state) => state.closeModal);
