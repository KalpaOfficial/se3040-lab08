function Card() {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', width: '250px', margin: '10px' }}>
      <img src="https://picsum.photos/250/150" alt="product" style={{ width: '100%', borderRadius: '4px' }} />
      <h3>Product Name</h3>
      <p>This is a short description of the product or service.</p>
    </div>
  )
}

export default Card