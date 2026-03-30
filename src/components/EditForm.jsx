import React from "react";

function EditForm({
  formData,
  fieldErrors,
  onChange,
  onSave,
  onCancel,
  toast,
  globalError,
}) {
  const fieldClass = (field) =>
    fieldErrors[field] ? "form-input input-error" : "form-input";

  return (
    <section>
      <h1 className="edit-title">Editar Publicación</h1>
      <p className="edit-subtitle">INFORMACIÓN PERSONAL</p>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">TÍTULO PROPIEDAD</label>
          <input
            className={fieldClass("title")}
            value={formData.title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder="Apartamento Centro"
          />
          <div className="input-line" />
          {fieldErrors.title && <p className="field-error">{fieldErrors.title}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">DETALLES DE LA PROPIEDAD</label>
          <input
            className={fieldClass("details")}
            value={formData.details}
            onChange={(e) => onChange("details", e.target.value)}
            placeholder="Detalles de la propiedad"
          />
          <div className="input-line" />
          {fieldErrors.details && <p className="field-error">{fieldErrors.details}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">TIPO OPERACIÓN</label>
          <select
            className={fieldClass("operationType")}
            value={formData.operationType}
            onChange={(e) => onChange("operationType", e.target.value)}
          >
            <option value="">Seleccione</option>
            <option value="Venta">Venta</option>
            <option value="Alquiler">Alquiler</option>
            <option value="Anticrético">Anticrético</option>
          </select>
          <div className="input-line" />
          {fieldErrors.operationType && (
            <p className="field-error">{fieldErrors.operationType}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">UBICACIÓN</label>
          <input
            className={fieldClass("location")}
            value={formData.location}
            onChange={(e) => onChange("location", e.target.value)}
            placeholder="16 de julio y Av. Oquendo"
          />
          <div className="input-line" />
          {fieldErrors.location && (
            <p className="field-error">{fieldErrors.location}</p>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">PRECIO</label>
          <input
            className={fieldClass("price")}
            value={formData.price}
            onChange={(e) => onChange("price", e.target.value)}
            placeholder="230000.00"
          />
          <div className="input-line" />
          {fieldErrors.price && <p className="field-error">{fieldErrors.price}</p>}
        </div>
      </div>

      {globalError && <div className="alert error mt-20">{globalError}</div>}
      {toast && <div className="alert success mt-20">{toast}</div>}

      <div className="edit-actions">
        <button className="btn btn-primary" onClick={onSave}>
          Guardar Cambios
        </button>
        <button className="btn btn-gray" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </section>
  );
}

export default EditForm;