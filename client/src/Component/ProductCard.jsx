
import React from 'react'
import { Link } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import {
  Heading,
  Text,
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  Spacer,
  Flex,
  Container
} from "@chakra-ui/react";

function ProductCard({product}) {
  console.log(product);
  return (
     <Link to={`/products/${product._id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-64 overflow-hidden bg-gray-200">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.stock_quantity === 0 && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-lg">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-5">
            <span className="text-2xl font-bold text-primary-600">
              ${product.price}
            </span>
            <Button
              // onClick={handleAddToCart}
              disabled={product.stock_quantity === 0}
              colorScheme='blue'
              className="flex items-center space-x-2 disabled:opacity-50"
            >
              <ShoppingCart />
              <span>Add</span>
            </Button>
          </div>
          {product.category && (
            <div className="mt-3">
              <span className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                {product.category}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

export default ProductCard