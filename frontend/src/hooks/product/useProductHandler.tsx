import { useState, useEffect } from 'react';

interface Product {
    id?: string;  // Made optional since it's created
    name: string;
    price: number;
    description: string;
    category: string;
    brand: string;
    stock: number;
    images?: string[];
}

interface Pagination {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  nextPage: number | null;
  prevPage: number | null;
}

interface FilterParams {
  category?: string;
  brand?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export const useProductHandler = (initialParams: FilterParams = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [params, setParams] = useState<FilterParams>({
    page: 1,
    limit: 10,
    ...initialParams
  });

    const fetchProducts = async () => {
    try {
        setLoading(true);
        setError(null);
        const FRONTEND_URL = process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000';
        // const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
        
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.set('page', params.page.toString());
        if (params.limit) queryParams.set('limit', params.limit.toString());
        if (params.category) queryParams.set('category', params.category);
        if (params.brand) queryParams.set('brand', params.brand);
        if (params.sort) queryParams.set('sort', params.sort);

       const response = await fetch(`${FRONTEND_URL}/api/product?${queryParams.toString()}`);
    //    const response = await fetch(`${BACKEND_URL}/api/products/filter-product?${queryParams.toString()}`);
        
        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch products');
        }
        
        const data = await response.json();
        console.log("useProductHandler->",data)

        setProducts(data.products || data.data?.products || data.data?.data?.products);
        setPagination(data.pagination || data.data?.pagination || data.data?.data?.pagination);
    } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
        console.error('Fetch products error:', err);
    } finally {
        setLoading(false);
    }
    };

  useEffect(() => {
    fetchProducts();
  }, [params]);

  const updateParams = (newParams: Partial<FilterParams>) => {
    setParams(prev => ({ ...prev, ...newParams }));
  };

  return {
    products,
    pagination,
    loading,
    error,
    params,
    updateParams,
    refetch: fetchProducts
  };
};