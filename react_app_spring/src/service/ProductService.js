import axios, { Axios } from "axios";

//base de datos ficticia
const initProduct = [
    {id: 1,name : "Monitor Smasung",price : 599,description : "nose"},
    {id: 2,name : "Laptop Huawei",price : 12000,description : "mejor que mackbook"},
    {id: 3,name : "Mouse pad",price : 190,description : "Mouse para programar"},
    {id: 4,name : "Teclado mecanico",price : 200,description : "Teclado asi bien exotico"}
]

export const listProduct = () => {
    return initProduct;
}

//conxion a base de datos real
const baseUrl = 'http://localhost:8080/products';
export const findAll = async () => {
    try {
        const response = await axios.get(baseUrl);
        return response;
    } catch (error) {
        console.log(error);
    }
    return null;
}

//funcion para crear
export const create = async ({name,description,price}) => {
    try {
        const response = await axios.post(baseUrl,{name,description,price});
        return response;    
    } catch (error) {
        console.log(error);
    }
    return undefined;
}

//funcion para actualizar
export const update = async ({id,name,description,price}) => {
    try {
        const response = await axios.put(baseUrl + '/' + id,{name,description,price});
        return response;
    } catch (error) {
        console.log(error);
    }
    return null;
}

export const deletes = async (id) => {
    try {
        await axios.delete(baseUrl + '/' +id);
    } catch (error) {
        console.log(error);
    }
}