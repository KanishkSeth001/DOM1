const user = {
    name : "kanishk",
    address : {
        city : "Bhopal",
        pin : 343245,
        location : {
            lat : 23.2,
            lng : 77.4,
        },
    },
};
console.log(user.address.location.lng); // deep access
//Object destructuring
let {lat,lng} = user.address.location;
console.log(lat,lng);