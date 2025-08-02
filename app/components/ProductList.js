export default function ProductList() {
  const products = [
    {
      title: 'Classic Sneakers',
      description: 'Comfortable and stylish sneakers for daily wear.',
      imageUrl: 'https://picsum.photos/400/300?random=1',
    },
    {
      title: 'Leather Backpack',
      description: 'Premium leather backpack for everyday use.',
      imageUrl: 'https://picsum.photos/400/300?random=2',
    },
    {
      title: 'Smart Watch',
      description: 'Fitness tracker and smartwatch combo.',
      imageUrl: 'https://picsum.photos/400/300?random=3',
    },
    {
      title: 'Leather Backpack',
      description: 'Premium leather backpack for everyday use.',
      imageUrl: 'https://picsum.photos/400/300?random=2',
    },
    {
      title: 'Smart Watch',
      description: 'Fitness tracker and smartwatch combo.',
      imageUrl: 'https://picsum.photos/400/300?random=3',
    },
  ];

  return (
    <div className="container my-5">
      <div className="row">
        {products.map((product, index) => (
          <div key={index} className="col-lg-4 col-md-6 col-sm-12 mb-4">
            <div className="card h-100">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="card-img-top"
                style={{ objectFit: 'cover', height: '200px' }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                 <button className="btn btn-primary">Check Now </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
