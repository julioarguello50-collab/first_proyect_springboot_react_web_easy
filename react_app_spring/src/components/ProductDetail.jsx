import PropTypes from "prop-types"

export const ProductDetail = ({product,handlerRomoved,productSelect}) => {
    return(
        <>
        <tr>
            <td>{product.name}</td>
            <td>{product.price}</td>
            <td>{product.description}</td>
            <td><button on onClick={() => productSelect(product)} className="btn btn-secondary btn-sm">update</button></td>
            <td><button onClick={() => handlerRomoved(product.id)} className="btn btn-danger btn-sm">remove</button></td>
        </tr>
        </>
    )
}

ProductDetail.PropTypes = {
    product : PropTypes.string.isRequired
}