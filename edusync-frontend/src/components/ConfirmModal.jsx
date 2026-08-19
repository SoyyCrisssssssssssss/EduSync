import { motion } from "framer-motion";

function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/60
        flex
        items-center
        justify-center
        z-50
      "
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="
          bg-slate-900
          rounded-2xl
          p-8
          w-[420px]
          shadow-2xl
          border
          border-slate-700
        "
      >
        <h2 className="text-2xl font-bold mb-4 text-white">
          {title}
        </h2>

        <p className="text-slate-300 mb-8">
          {message}
        </p>

        <div className="flex justify-end gap-4">

          <button
            onClick={onCancel}
            className="
              px-5
              py-2
              rounded-xl
              bg-slate-700
              hover:bg-slate-600
            "
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="
              px-5
              py-2
              rounded-xl
              bg-red-600
              hover:bg-red-700
              font-bold
            "
          >
            Eliminar
          </button>

        </div>
      </motion.div>
    </div>
  );
}

export default ConfirmModal;