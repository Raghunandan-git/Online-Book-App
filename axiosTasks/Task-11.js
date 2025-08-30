import axiosInstance from "../axiosInstance.js";

const SearchByISBN = (isbn)=>{
    axiosInstance
    .get(`/books/${isbn}`)
    .then((response)=>{
        console.log('Book found by ISBN:',response.data);
    })
    .catch((error)=>{
        console.error('Error finding Book:',error);
    });
};

SearchByISBN("9780143127741");