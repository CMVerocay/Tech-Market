import ProductCard from "@/components/ProductCard";
import { getAllProductsService } from "@/utils/products.helper";
import Link from "next/link";

const ProductList = async () => {

const allProducts = await getAllProductsService()

    return (
    <div>
        <section className="w-full flex items-center justify-center gap-6 flex-wrap mt-15 mb-35">
            {allProducts && allProducts.map((product) => {
                return (
                    <div key={product.id}>
                    <Link key={product.id} href={`/product/${product.id}`}>
                        <ProductCard product={product}/>
                    </Link>
                    </div>
                )
            })}
        </section>
    </div>
    );
};

export default ProductList;