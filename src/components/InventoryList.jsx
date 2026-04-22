import { useSelector } from "react-redux";

export default function InventoryList() {
  const items = useSelector((state) => state.inventory.items);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Nama Barang</th>
          <th>Kuantitas</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.qty}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
