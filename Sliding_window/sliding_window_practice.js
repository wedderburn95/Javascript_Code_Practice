function App() {
  const [items, setItems] = React.useState([]);

  React.useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    // await was used here
    const res = await fetch("http://localhost:3000/items");
    // The problem is await was not used here. data = res.json(); returns a Promise, not the actual data.
    const data = res.json();
    // So right now: data = Promise

    setItems(data);
    // Now items becomes a Promise, not an array.
  };

  return (
    <div>
      {/* But Promises don’t have .map(). */}
      {items.map((item) => (
        <p key={item._id}>{item.name}</p>
      ))}
    </div>
  );
}
