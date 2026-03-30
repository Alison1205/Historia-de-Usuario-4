import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import PropertyCard from "./components/PropertyCard";
import Modal from "./components/Modal.jsx";
import EditForm from "./components/EditForm";
import { initialProperties, currentUser, emptyErrors } from "./data/properties";

function App() {
  const [properties, setProperties] = useState(initialProperties);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [saveConfirmOpen, setSaveConfirmOpen] = useState(false);
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState(null);
  const [toast, setToast] = useState("");
  const [globalError, setGlobalError] = useState("");
  const [fieldErrors, setFieldErrors] = useState(emptyErrors);

  const [formData, setFormData] = useState({
    title: "",
    details: "",
    operationType: "",
    price: "",
    location: "",
  });

  const [originalData, setOriginalData] = useState(null);

  const editingProperty = useMemo(
    () => properties.find((property) => property.id === editingPropertyId) || null,
    [editingPropertyId, properties]
  );

  const hasChanges = useMemo(() => {
    if (!originalData) return false;
    return JSON.stringify(formData) !== JSON.stringify(originalData);
  }, [formData, originalData]);

  const openEditConfirmation = (property) => {
    if (!currentUser.authenticated) {
      setGlobalError("Debes iniciar sesión para editar una publicación.");
      return;
    }

    if (property.ownerId !== currentUser.id) {
      setGlobalError("No tienes permiso para editar esta publicación.");
      return;
    }

    setGlobalError("");
    setEditingPropertyId(property.id);
    setConfirmOpen(true);
  };

  const handleConfirmEdit = () => {
    if (!editingProperty) return;

    const nextData = {
      title: editingProperty.title,
      details: editingProperty.details,
      operationType: editingProperty.operationType,
      price: editingProperty.price,
      location: editingProperty.location,
    };

    setFormData(nextData);
    setOriginalData(nextData);
    setFieldErrors(emptyErrors);
    setToast("");
    setGlobalError("");
    setConfirmOpen(false);
    setEditOpen(true);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => ({ ...prev, [field]: "" }));
    setGlobalError("");
  };

  const validateForm = () => {
    const errors = { ...emptyErrors };

    if (!formData.title.trim()) {
      errors.title = "No se puede dejar datos obligatorios en blanco";
    } else if (
      !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(formData.title.trim()) ||
      /^[0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]+$/.test(formData.title.trim())
    ) {
      errors.title = "Título inválido: debe contener texto legible";
    }

    if (formData.details.trim()) {
      if (
        !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(formData.details.trim()) ||
        /^[0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]+$/.test(formData.details.trim())
      ) {
        errors.details = "Detalles inválidos: debe contener texto legible";
      }
    }

    if (!formData.operationType.trim()) {
      errors.operationType = "Seleccione el tipo de operación";
    }

    if (!formData.price.trim()) {
      errors.price = "No se puede dejar datos obligatorios en blanco";
    } else if (!/^\d+(\.\d{1,2})?$/.test(formData.price.trim())) {
      errors.price = "Ingrese un precio válido: solo números y hasta 2 decimales";
    }

    if (!formData.location.trim()) {
      errors.location = "No se puede dejar datos obligatorios en blanco";
    }

    setFieldErrors(errors);
    return Object.values(errors).every((value) => value === "");
  };

  const handleSaveClick = () => {
    setToast("");
    setGlobalError("");

    if (!hasChanges) {
      setToast("No se detectaron cambios");
      return;
    }

    if (!validateForm()) {
      setGlobalError("Revisa los campos marcados en rojo antes de guardar.");
      return;
    }

    setSaveConfirmOpen(true);
  };

  const handleConfirmSave = () => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === editingPropertyId
          ? {
              ...property,
              title: formData.title.trim(),
              details: formData.details.trim(),
              operationType: formData.operationType.trim(),
              price: formData.price.trim(),
              location: formData.location.trim(),
            }
          : property
      )
    );

    setSaveConfirmOpen(false);
    setEditOpen(false);
    setToast("Publicación Actualizada con exactitud");
    setFieldErrors(emptyErrors);
    setOriginalData(null);
    setEditingPropertyId(null);
  };

  const handleCancelEdit = () => {
    if (!hasChanges) {
      setEditOpen(false);
      setFieldErrors(emptyErrors);
      setGlobalError("");
      setEditingPropertyId(null);
      return;
    }

    setCancelConfirmOpen(true);
  };

  const handleDiscardChanges = () => {
    setCancelConfirmOpen(false);
    setEditOpen(false);
    setFieldErrors(emptyErrors);
    setGlobalError("");
    setEditingPropertyId(null);
    setOriginalData(null);
    setToast("");
    setFormData({
      title: "",
      details: "",
      operationType: "",
      price: "",
      location: "",
    });
  };

  return (
    <div className="page">
      <div className="app-shell">
        <Header userName={currentUser.name} />

        <main className="main-content">
          {!editOpen && (
            <>
              <h1 className="page-title">Mis publicaciones</h1>

              {toast && <div className="alert success">{toast}</div>}
              {globalError && <div className="alert error">{globalError}</div>}

              <div className="property-grid">
                {properties.map((property) => {
                  const canEdit =
                    currentUser.authenticated && property.ownerId === currentUser.id;

                  return (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      canEdit={canEdit}
                      onEdit={() => openEditConfirmation(property)}
                    />
                  );
                })}
              </div>
            </>
          )}

          {editOpen && (
            <EditForm
              formData={formData}
              fieldErrors={fieldErrors}
              onChange={handleInputChange}
              onSave={handleSaveClick}
              onCancel={handleCancelEdit}
              toast={toast}
              globalError={globalError}
            />
          )}
        </main>
      </div>

      {confirmOpen && (
        <Modal onClose={() => setConfirmOpen(false)}>
          <h3 className="modal-title">Editar publicación</h3>
          <p className="modal-text">¿Está seguro que desea editar?</p>
          <div className="modal-actions">
            <button className="btn btn-light" onClick={() => setConfirmOpen(false)}>
              Cancelar
            </button>
            <button className="btn btn-dark" onClick={handleConfirmEdit}>
              Editar
            </button>
          </div>
        </Modal>
      )}

      {saveConfirmOpen && (
        <Modal onClose={() => setSaveConfirmOpen(false)}>
          <h3 className="modal-title">Confirmar cambios</h3>
          <p className="modal-text">
            ¿Desea guardar los cambios realizados en la publicación?
          </p>
          <div className="modal-actions">
            <button className="btn btn-light" onClick={() => setSaveConfirmOpen(false)}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={handleConfirmSave}>
              Guardar
            </button>
          </div>
        </Modal>
      )}

      {cancelConfirmOpen && (
        <Modal onClose={() => setCancelConfirmOpen(false)}>
          <h3 className="modal-title">Cambios sin guardar</h3>
          <p className="modal-text">¿Desea guardar o descartar los cambios?</p>
          <div className="modal-actions">
            <button className="btn btn-light" onClick={handleDiscardChanges}>
              No
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                setCancelConfirmOpen(false);
                handleSaveClick();
              }}
            >
              Sí
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default App;