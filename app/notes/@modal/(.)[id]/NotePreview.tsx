"use client";

import { useRouter } from "next/navigation";

import Modal from "../../../../components/Modal/Modal";

import css from "./NotePreview.module.css";

interface NotePreviewProps {
  children: React.ReactNode;
}

const NotePreview = ({ children }: NotePreviewProps) => {
  const router = useRouter();

  return (
    <Modal onClose={() => router.back()}>
      <button className={css.backBtn} onClick={() => router.back()}>
        Back
      </button>

      {children}
    </Modal>
  );
};

export default NotePreview;
