import React from 'react';

const productsList = [
  {
    id: 1,
    title: 'Cypher',
    description: 'AI learning assistant for students'
  },
  {
    id: 2,
    title: 'Morpheus',
    description: 'AI-powered teaching assistant'
  },
  {
    id: 3,
    title: 'Zion',
    description: 'All-in-one AI tools for schools'
  },
  {
    id: 4,
    title: 'NEO',
    description: 'Hands-on AI innovation lab'
  },
  {
    id: 5,
    title: 'Matrix',
    description: 'AI infrastructure for schools'
  }
];

const Products = () => {
  return (
    <section id="products" className="products">
      <div className="container">
        <h2 className="products-title">Our AI Ecosystem</h2>
        <div className="products-grid">
          {productsList.map((product) => (
            <div key={product.id} className="product-card">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-desc">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
