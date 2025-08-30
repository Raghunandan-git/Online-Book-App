import axiosInstance from "../axiosInstance.js";

const getAllBooks = async ()=>{
    try{
        const response = axiosInstance.get('/book');
        console.log('Book List:',response.data);
    }catch(error){
        console.error(error);
    }
}

getAllBooks();