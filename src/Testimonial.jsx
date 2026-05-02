function Testimonial() {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', margin: '20px', maxWidth: '400px' }}>
      <img
        src="https://picsum.photos/60"
        alt="customer"
        style={{ borderRadius: '50%', width: '60px', height: '60px' }}
      />
      <p style={{ fontStyle: 'italic' }}>"This is the best product I have ever used! Highly recommend it."</p>
      <p style={{ fontWeight: 'bold' }}>- Kalpa -</p>
    </div>
  )
}

export default Testimonial