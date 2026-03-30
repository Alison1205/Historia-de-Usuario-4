export const currentUser = {
  id: 7,
  name: "Cuenta",
  authenticated: true,
};

export const emptyErrors = {
  title: "",
  details: "",
  operationType: "",
  price: "",
  location: "",
};

export const initialProperties = [
  {
    id: 1,
    ownerId: 7,
    title: "Residencia Moderna",
    details: "Casa amplia con diseño moderno, iluminación natural y patio frontal.",
    operationType: "Venta",
    price: "150000.00",
    location: "Cochabamba, Zona Norte",
    baths: 3,
    rooms: 4,
    area: 300,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    ownerId: 7,
    title: "Residencia Moderna",
    details: "Propiedad cómoda con garaje y buena distribución interior.",
    operationType: "Venta",
    price: "180000.00",
    location: "Cochabamba, Sacaba",
    baths: 4,
    rooms: 5,
    area: 320,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    ownerId: 7,
    title: "Residencia Moderna",
    details: "Vivienda familiar cercana a avenidas principales y transporte.",
    operationType: "Venta",
    price: "190000.00",
    location: "Cochabamba, Zona Norte Tiquipaya",
    baths: 5,
    rooms: 6,
    area: 350,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    ownerId: 99,
    title: "Casa Ajena",
    details: "Esta propiedad es de otro usuario y no debe mostrar editar.",
    operationType: "Venta",
    price: "210000.00",
    location: "Cochabamba, Queru Queru",
    baths: 4,
    rooms: 5,
    area: 340,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  },
];

export function formatPrice(value) {
  const number = Number(value);
  if (Number.isNaN(number)) return "$0.00";

  return `$${number.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}