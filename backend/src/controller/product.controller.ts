import { Request, Response } from "express";
import { createProduct, findFilteredProducts, findProductById, getProductsCount, updateProduct, deleteProduct }  from "../services/product.services";
import ApiError from "../utils/ApiError";
import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";
import uploadOneCloudinary from "../utils/cloudinary";

interface Product {
    id?: string;  // Made optional since it's created
    name: string;
    slug?: string;
    price: number;
    description: string;
    categories?: string;
    brand?: string;
    stockQuantity: number;
    sku?:string;
    images?: string[];
    isFeatured?: boolean;
    isActive?: boolean;
}

const addProduct = asyncHandler(async (req: Request, res: Response) => {
    const body = req.body as Partial<Product>;
    const { name, price, description, categories, brand, stockQuantity, sku, slug } = body;

    // Required fields check
    if (!name || !price || !description || !stockQuantity) {
        throw new ApiError(400, "Name, price, description, and stockQuantity are required");
    }

    // Numeric checks
    const numericPrice = Number(price);
    const numericStock = Number(stockQuantity);
    if (isNaN(numericPrice) || isNaN(numericStock)) {
        throw new ApiError(400, "Price and stockQuantity must be valid numbers");
    }

    if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        throw new ApiError(400, "At least one product image is required");
    }

    // Upload all images to Cloudinary
    const uploadedUrls: string[] = [];
    for (const file of req.files as Express.Multer.File[]) {
        const uploaded = await uploadOneCloudinary(file.path);
        if (!uploaded?.url) {
            throw new ApiError(500, "Image upload failed");
        }
        uploadedUrls.push(uploaded.url);
    }

    // Create product
    const product = await createProduct({
        name,
        slug,
        price: numericPrice,
        description,
        categories, // consider changing to category IDs array
        brand,
        stockQuantity: numericStock,
        sku,
        images: uploadedUrls,
    });

    return res.status(201).json(new ApiResponse(201, product, "Product created successfully"));
});

const applyFilter = asyncHandler(async(req: Request, res: Response) => {    

  const { category, brand, sort, page = '1', limit = '4' } = req.query;
  
  // Build Prisma where clause
  const where: any = {};
  
  if (category) where.category = category.toString();
  if (brand) where.brand = brand.toString();
  
  // Pagination calculation
  const pageNumber = parseInt(page as string);
  const limitNumber = parseInt(limit as string);
  const skip = (pageNumber - 1) * limitNumber;
  
  // Sorting options
  let orderBy: any = {};
  switch(sort) {
    case 'price_asc':
      orderBy = { price: 'asc' };
      break;
    case 'price_desc':
      orderBy = { price: 'desc' };
      break;
    case 'newest':
      orderBy = { createdAt: 'desc' };
      break;
    case 'name_asc':  // A-Z sorting
      orderBy = { name: 'asc' };
      break;
    case 'name_desc': // Z-A sorting
      orderBy = { name: 'desc' };
      break;
    default:
      orderBy = { createdAt: 'desc' }; // Default sorting
  }
  
  try {
    const [products, totalCount] = await Promise.all([
      findFilteredProducts({
        where,
        skip,
        take: limitNumber,
        orderBy
      }),
      getProductsCount(where)
    ]);
    
    const totalPages = Math.ceil(totalCount / limitNumber);
    
    res.status(200).json(new ApiResponse(200, {
      products,
      pagination: {
        totalItems: totalCount,
        totalPages,
        currentPage: pageNumber,
        itemsPerPage: limitNumber,
        nextPage: pageNumber < totalPages ? pageNumber + 1 : null,
        prevPage: pageNumber > 1 ? pageNumber - 1 : null
      },
      sortOptions: [
        { value: 'price_asc', label: 'Price: Low to High' },
        { value: 'price_desc', label: 'Price: High to Low' },
        { value: 'name_asc', label: 'Name: A-Z' },
        { value: 'name_desc', label: 'Name: Z-A' },
        { value: 'newest', label: 'Newest Arrivals' }
      ]
    }, "Products filtered successfully"));
    
  } catch (error) {
    throw new ApiError(500, "Error filtering products");
  }
});

const updateOneProduct = asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<Product>;
    const { name, price, description, categories, brand, stockQuantity } = body;

   console.log({ name, price, description, categories, brand, stockQuantity })
    
    const productId = req.params.id;
    const product = await findProductById(productId);
    if (!product) {
        throw new ApiError(404, "Product not found");
    }

    const updatedProduct = await updateProduct(productId, {
        ...(name && { name }),
        ...(price && { price: Number(price) }),
        ...(description && { description }),
        ...(categories && { categories }),
        ...(brand && { brand }),
        ...(stockQuantity && { stockQuantity: Number(stockQuantity) })
    })

    return res.status(200).json(new ApiResponse(200, updatedProduct, "Product updated successfully"));
})

const deleteOneProduct = asyncHandler(async (req: Request, res: Response) => {
    const productId = req.params.id;
    const product = await findProductById(productId);
    if (!product) {
        throw new ApiError(404, "Product not found");
    }
    const del_Product = await deleteProduct(productId)

    if(!del_Product) { throw new ApiError(400, "can not delete product!")}
    
    return res.status(200).json(new ApiResponse(200, {}, "product deleted"))
    
})

const ProductController = {
    addProduct,
    updateOneProduct,
    deleteOneProduct,
    applyFilter
}

export default ProductController;