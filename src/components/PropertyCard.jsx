import React from "react";
import { Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import { formatPrice } from "../data/properties";

function PropertyCard({ property, canEdit, onEdit }) {
  return (
    <article className="property-card">
      <img src={property.image} alt={property.title} className="property-image" />

      <div className="property-body">
        <div className="property-header">
          <h2 className="property-title">{property.title}</h2>
          <span className="property-price">{formatPrice(property.price)}</span>
        </div>

        <div className="property-location">
          <MapPin size={16} />
          <span>{property.location}</span>
        </div>

        <div className="property-features">
          <div className="feature">
            <Bath size={16} />
            <span>{property.baths}</span>
          </div>
          <div className="feature">
            <BedDouble size={16} />
            <span>{property.rooms}</span>
          </div>
          <div className="feature">
            <Ruler size={16} />
            <span>{property.area}m</span>
          </div>
        </div>

        <div className="property-actions">
          {canEdit && (
            <button className="btn btn-outline" onClick={onEdit}>
              Editar
            </button>
          )}
          <button className="btn btn-primary">Eliminar</button>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;