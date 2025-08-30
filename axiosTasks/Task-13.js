import axiosInstance from "../axiosInstance.js";

const SearchbyTitle = (title)=>{
    axiosInstance
    .get(`books/title/${title}`)
    .then((response)=>{
        console.log("Book found by title:",response.data);
    })
    .catch(error=>{
        console.error("Error finding book:",error);
    });
}

SearchbyTitle("The Martian");