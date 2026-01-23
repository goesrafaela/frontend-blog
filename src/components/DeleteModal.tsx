type Props = {
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteModal({ onCancel, onConfirm }: Props) {
  return (
    <div className="modalOverlay">
      <div className="modal">
        <h3>Excluir Artigo</h3>
        <p>
          Tem certeza que deseja excluir este artigo? Esta ação não pode ser
          desfeita.
        </p>

        <div className="modalActions">
          <button className="btn btn--outline" onClick={onCancel}>
            Cancelar
          </button>
          <button className="btn btn--danger" onClick={onConfirm}>
            Excluir
          </button>
        </div>
      </div>
    </div>
  );
}
