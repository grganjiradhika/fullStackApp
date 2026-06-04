import { useState, useEffect } from 'react';
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../service/productService';

/**
 * ProductController Component
 * Manages all product-related business logic and state
 */
const ProductController = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Fetch all products
    const fetchAllProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (err) {
            setError(err.message || 'Failed to fetch products');
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch product by ID
    const fetchProductById = async (id) => {
        setLoading(true);
        setError(null);
        try {
            const response = await getProductById(id);
            setSelectedProduct(response.data);
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to fetch product');
            console.error('Error fetching product:', err);
        } finally {
            setLoading(false);
        }
    };

    // Add new product
    const addProduct = async (productData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await createProduct(productData);
            setProducts([...products, response.data]);
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to create product');
            console.error('Error creating product:', err);
        } finally {
            setLoading(false);
        }
    };

    // Update product
    const editProduct = async (id, productData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await updateProduct(id, productData);
            setProducts(products.map(p => p._id === id ? response.data : p));
            setSelectedProduct(response.data);
            return response.data;
        } catch (err) {
            setError(err.message || 'Failed to update product');
            console.error('Error updating product:', err);
        } finally {
            setLoading(false);
        }
    };

    // Delete product
    const removeProduct = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await deleteProduct(id);
            setProducts(products.filter(p => p._id !== id));
            if (selectedProduct?._id === id) {
                setSelectedProduct(null);
            }
        } catch (err) {
            setError(err.message || 'Failed to delete product');
            console.error('Error deleting product:', err);
        } finally {
            setLoading(false);
        }
    };

    // Clear error
    const clearError = () => {
        setError(null);
    };

    // Load products on mount
    useEffect(() => {
        fetchAllProducts();
    }, []);

    // Pass state and actions to child components
    const controllerProps = {
        products,
        selectedProduct,
        loading,
        error,
        setSelectedProduct,
        fetchAllProducts,
        fetchProductById,
        addProduct,
        editProduct,
        removeProduct,
        clearError
    };

    return children(controllerProps);
};

export default ProductController;
