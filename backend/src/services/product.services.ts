import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createProduct = async (data: unknown | any) => {
    return await prisma.product.create({
        data: {
            name: data.name,
            price: data.price,
            description: data.description,
            categories: data.categories,
            images: data?.images,
            brand: data.brand,
            stockQuantity: data.stockQuantity,
            isFeatured: data?.boolean,
            isActive: data?.boolean,
            sku: data?.sku,
        }
    })
}

export const findFilteredProducts = async (params: {
  where?: any;
  skip?: number;
  take?: number;
  orderBy?: any;
}) => {
  return await prisma.product.findMany({
    where: params.where,
    skip: params.skip,
    take: params.take,
    orderBy: params.orderBy,
    include: {
      reviews: {
        select: {
          id: true,
          rating: true,
          comment: true
        }
      }
    }
  });
};

export const getProductsCount = async (where?: any) => {
  return await prisma.product.count({ where });
};

export const findProductById = async (id: string) => {
  return await prisma.product.findUnique({
    where: {
      id
    }
  })
}

export const updateProduct = async (id: string, data: any) => {
  return await prisma.product.update({
    where: {
      id
    },
    data: {
        name: data?.name,
        price: data?.price,
        description: data?.description,
        categories: data?.categories,
        brand: data?.brand,
        stockQuantity: data?.stockQuantity,
        images: data?.images,
        sku: data?.sku,
        updatedAt: new Date(),
        }
  })
}

export const deleteProduct = async (id: string) => {
  return await prisma.product.delete({
    where: {
      id
    }
  })
}
