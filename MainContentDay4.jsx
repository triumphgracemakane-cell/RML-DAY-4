import ProductCard from './ProductCard';
function MainContentDay4() {
  const productList = [
    { id: 1, name: "Wireless Mouse", price: 2500 },
    { id: 2, name: "AirPods", price: 2000 },
    { id: 3, name: "Gaming Monitor", price: 15000 },
    { id: 4, name: "USB-C Hub", price: 1500 },
    { id: 5, name: "Webcam HD", price: 30000 }
  ];

  return (
    <main style={{ padding: '20px', backgroundColor: "#aaa9a9" }}>
      <h2 style={{ textAlign: 'center' }}>Available Products</h2>
      
      
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center' 
      }}>
        {productList.map((product) => (
          <ProductCard 
            key={product.id} 
            name={product.name} 
            price={product.price} 
          />
        ))}
      </div>
    </main>
  );
}

export default MainContentDay4;


