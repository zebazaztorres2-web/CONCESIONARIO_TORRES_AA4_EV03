
// Componente que muestra la lista de carros disponibles
// Proyecto Frontend React - Concesionario

import React from "react";

function CarList() {
  // Lista de carros simulada
  const carros = [
    { id: 1, marca: "Toyota", modelo: "Corolla", precio: 70000000 },
    { id: 2, marca: "Mazda", modelo: "CX-5", precio: 120000000 },
    { id: 3, marca: "Chevrolet", modelo: "Onix", precio: 65000000 }
  ];

  return (
    <div>
      <h2>Carros Disponibles</h2>
      <ul>
        {carros.map((carro) => (
          <li key={carro.id}>
            {carro.marca} {carro.modelo} - ${carro.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CarList;
