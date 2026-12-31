import { useEffect, useState } from "react"

const initialDataForm = {
    id : 0,
    name : '',
    price : '',
    description: ''
}

export const ProductForm = ({handleAdd,productSelect}) => {
    const[productForm,setProductForm] = useState(initialDataForm);

    //desarmamos el objeto json en variables indenpendientes
    const{id,name,price,description} = productForm;

    useEffect(() => {setProductForm(productSelect);},[productSelect]);
    
    return(
        <form onSubmit={(event) => {event.preventDefault();
            if(!name || !description || !price){alert('Ningun campo debe estar vacio')}
            console.log(productForm)
            handleAdd(productForm)
            setProductForm(initialDataForm);
        }}>
            <div>
                <input type="text" placeholder="Name" name="name" value={name} onChange={(event) => setProductForm({...productForm, name: event.target.value})}
                 className="form-control my-3 ms-5 mb-5  w-75"/>
            </div>
            
            <div>
                <input type="text" placeholder="Description" name="description" value={description} onChange={(event) => setProductForm({...productForm,description: event.target.value})}
                 className="form-control my-3 mb-5 ms-5 w-75"/>
            </div>
           
           <div>
                <input type="text" placeholder="Price" name="price" value={price} onChange={(event) => setProductForm({...productForm,price: event.target.value})}
                 className="form-control my-3 ms-5 w-75"/>
           </div>
            
            <div>
                <button type="submit" className="btn btn-primary">
                    {id > 0 ? 'update' : 'create'}
                </button>
            </div>
            
        </form>
    )
}