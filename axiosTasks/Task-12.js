import axiosInstance from "../axiosInstance.js";

const SearchbyAuthor = (author)=>{
    axiosInstance
    .get(`books/author/${author}`)
    .then((response)=>{
        console.log("Book found by author:",response.data);
    })
    .catch(error=>{
        console.error("Error finding book:",error);
    });
}

SearchbyAuthor("Andy Weir");