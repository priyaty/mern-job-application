import { useState } from "react";

export const useModal = () => {

    const [openModalId, setOpenModalId] = useState<string | null>(null);

    const handleOpenModal = (id: string) => {
        setOpenModalId(id)
    }

    const handleCloseModal = () => {
        setOpenModalId(null)
    }

    return {
        openModalId,
        handleOpenModal,
        handleCloseModal
    }
}