import { IProductDetailProps } from "@/interfaces/Product/IProductDetailProps";
import { IProduct } from "@/interfaces/Product/IProduct";
import { getProductByIdService } from "@/utils/products.helper";
import { notFound } from "next/navigation";


const ProductDetailPage = async ({params}: IProductDetailProps) => {
    const {idProduct} = await params;

    let productData: IProduct;

    try {
        productData = await getProductByIdService(idProduct);
    } catch (error) {
        console.log(error);
        notFound();
    }

    return (
    <div className="flex flex-col items-center max-w-4xl mx-auto mt-10" >
        <h1 className="text-chocolate text-3xl font-semibold mt-20" >{productData.name}</h1>

    <div className="w-full flex justify-center">
        <img src={productData.image} alt= "imagen del producto" className="w-150 h-150 rounded-lg mt-10 mb-6" />
    </div>

        <p className="text-chocolate text-lg mt-6 text-center px-4">{productData.description}</p>

        <p className="text-chocolate text-2xl font-bold mt-4" >${productData.price}</p>

    </div>
    );
};

export default ProductDetailPage;