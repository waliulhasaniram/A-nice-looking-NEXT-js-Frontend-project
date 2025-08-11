"use client";
import React from 'react';
import Image from 'next/image';
import { useProductHandler } from '@/hooks/product/useProductHandler';

const ProductListPage = () => {
  const {
    products,
    pagination,
    loading,
    error,
    params,
    updateParams
  } = useProductHandler();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateParams({ sort: e.target.value, page: 1 });
  };

  const handlePageChange = (page: number) => {
    updateParams({ page });
  };

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;
  if (error) return <div className="text-red-500 text-center p-4">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8 text-amber-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-black">Products</h1>
        
        <select
          onChange={handleSortChange}
          value={params.sort || 'newest'}
          className="border rounded px-3 py-2 bg-white text-black"
        >
          <option value="newest">Newest Arrivals</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A-Z</option>
          <option value="name_desc">Name: Z-A</option>
        </select>
      </div>

      {products.length === 0 ? (
        <div className="max-w-xs rounded-lg border shadow-md p-4">
          <div className="flex justify-center">
            <div className="w-40 h-40 bg-gray-200 animate-pulse rounded"></div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div> 
            <div className="h-6 bg-gray-300 rounded w-1/2 animate-pulse"></div> 
          </div>

          <div className="mt-4">
            <div className="h-10 w-full bg-yellow-400 rounded animate-pulse"></div>
          </div>
      </div>
      ) : (
        <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <div 
              key={product.id} 
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Image container */}
              <div className="relative aspect-square w-full">
                <Image 
                  src={product.images?.[0] || '/placeholder-image.jpg'} 
                  alt={product.name} 
                  fill
                  loading='lazy'
                  className="object-cover p-4 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              
              {/* Product info */}
              <div className="p-4 border-t border-gray-100">
                <h3 className="font-semibold text-gray-900 line-clamp-1 mb-1">
                  {product.name}
                </h3>
                <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
                
                {/* Add to cart button */}
                <button className="mt-3 w-full bg-amber-300 hover:bg-amber-300 hover:cursor-pointer text-black font-medium py-2 rounded-lg transition-colors duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

          {pagination && (
            <div className="flex justify-center mt-8">
              <div className="flex gap-2">
                {pagination.prevPage && (
                  <button
                    onClick={() => handlePageChange(pagination.prevPage!)}
                    className="px-4 py-2 border rounded"
                  >
                    Previous
                  </button>
                )}
                
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-4 py-2 border rounded ${pagination.currentPage === page ? 'bg-blue-500 text-white' : ''}`}
                  >
                    {page}
                  </button>
                ))}
                
                {pagination.nextPage && (
                  <button
                    onClick={() => handlePageChange(pagination.nextPage!)}
                    className="px-4 py-2 border rounded"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductListPage;