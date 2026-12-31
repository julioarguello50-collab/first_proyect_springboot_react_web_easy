import { ProductDetail } from "./ProductDetail"
import PropTypes from "prop-types"
//Mandamos como parametro y lo recibe como hijo 
export const ProductTable = ({products,handlerRomove,productSelect}) => {
    return(
        <>
        <table className="table table-hover table-striped">
            <thead>
               <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>description</th>
                    <th>update</th>
                    <th>delete</th>
                </tr>
            </thead>
            <tbody>
                {products.map(product => {
                    return(
                        <ProductDetail product = {product} handlerRomoved = {handlerRomove} productSelect ={productSelect} key={product.name}/>
                        )
                    })}
                    
            </tbody>
        </table>
        </>
    )
}

ProductTable.propTypes = {
    products : PropTypes.string.isRequired
    //handlerRomove : PropTypes.object.isRequiered
} 