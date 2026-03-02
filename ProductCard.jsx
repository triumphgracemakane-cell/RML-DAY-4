function ProductCard({ name, price }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      margin: '10px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      width: '200px',
      textAlign: 'center'
    }}>
      <h3 style={{ color: '#333' }}>{name}</h3>
      <p style={{ color: '#666', fontWeight: 'bold' }}>Price: FCFA{price}</p>
      <button style={{
        backgroundColor: '#61dafb',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>

        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

