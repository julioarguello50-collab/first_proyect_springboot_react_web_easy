import { useEffect, useState } from "react"
import { create, deletes, findAll, listProduct, update } from "../service/ProductService"
import { ProductTable } from "./ProductTable"
import PropTypes from "prop-types"
import { ProductForm } from "./ProductForm"


export const ProductComponent = ({title}) =>{
    const[products,setProducts] = useState([]);

    const[productSelect,setProductSelect] = useState({
        id: 0,name : '',description : '',price : ''
    })

    //manejo de vida de un component en react
    const getProduct= async () => {
        const result = await findAll();
        setProducts(result.data._embedded.products);
    }  

    //un useEffect no puede ser asincrona
    useEffect(() => {
        getProduct();
    },[])
    
    const handlerProduct = async(product) => {
        console.log(product);
        if(product.id > 0){
            const response = await update(product)
            setProducts(products.map(pro => {

            if(pro.id == product.id){
                return {...response.data};
            }

            return pro;
            }));
        }else{
            const response = await create(product)
            setProducts([...products,{...response.data}]);
        }
    }

    const handlerRemove = async (id) => {
        console.log(id);
        await deletes(id);
        setProducts(products.filter(product => product.id != id));
    }

    const handlerProductSelect = (product) => {
        setProductSelect({...product})
    }

     return(
        <>  
            <h1>{title}</h1>
            <h2>Con Springboot</h2>
            <p>Al chile no le entiendo muy bien a react pero si a Java xd</p>

            {
                products.length == 0 ? <div className="alert alert-warning"><p>No hay productos en el sistema!</p></div>
                : <ProductTable products = {products} handlerRomove={handlerRemove} productSelect = {handlerProductSelect}/>
            }
            

            <ProductForm handleAdd = {handlerProduct} productSelect = {productSelect}/>
        </>
     )
}

ProductComponent.propTypes = {
    title : PropTypes.string.isRequired
}