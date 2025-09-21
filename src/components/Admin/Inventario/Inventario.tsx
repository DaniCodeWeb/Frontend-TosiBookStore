import { useState } from "react";
import styles from "./desktop.module.css";

interface InventoryItem {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  quantity: number;
  location: string;
  lastUpdated: string;
  status: string;
  editorial?: string;
}

const locations = ["Almacén A", "Almacén B", "Almacén C"];
const statuses = ["Disponible", "Stock Bajo", "Sin Stock"];

const initialItems: InventoryItem[] = [
  {
    id: 1,
    productId: 101,
    productName: "Antología Poética de Jaime Sáenz",
    sku: "LIB-POE-001",
    quantity: 15,
    location: "Estantería A1",
    lastUpdated: "2025-05-18 10:30:15",
    status: "Disponible",
    editorial: "Editorial Plural",
  },
  // ... resto de items
];

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [filterLocation, setFilterLocation] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      filterLocation === "" || item.location === filterLocation;

    const matchesStatus =
      filterStatus === "" || item.status === filterStatus;

    return matchesSearch && matchesLocation && matchesStatus;
  });

  return (
    <div className={styles.inventoryContainer}>
      <h3 className={styles.title}>Gestión de Inventario</h3>

      {/* Filtros */}
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
        >
          <option value="">Todas las ubicaciones</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">Todos los estados</option>
          {statuses.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Tabla */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>SKU</th>
            <th>Cantidad</th>
            <th>Ubicación</th>
            <th>Estado</th>
            <th>Última Actualización</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.productName}</td>
              <td>{item.sku}</td>
              <td>{item.quantity}</td>
              <td>{item.location}</td>
              <td>
                <span
                  className={
                    item.status === "Disponible"
                      ? styles.statusDisponible
                      : item.status === "Stock Bajo"
                      ? styles.statusBajo
                      : styles.statusSin
                  }
                >
                  {item.status}
                </span>
              </td>
              <td>{item.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
