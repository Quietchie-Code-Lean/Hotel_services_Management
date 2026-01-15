const servicesList = document.querySelector('#list_services');
const servicesQuantity = document.querySelector('#quantity_services');
const deleteServices = document.querySelector('#delete_services');


let data = []
let allDeleted = 1


const GetServices = async () => {

    try {
        const response = await fetch("./assets/arrayData.json");
        data = await response.json()
        console.log(data, "It came from placeholder")
        if (!data) throw new Error("Not data available")

        render()
    } catch (error) {
        console.log(error, "There was an error loading the data")
    }
}



const render = () => {
    let HTMLcontent = "";

    for (const service of data) {
        HTMLcontent += ` <li>
                    ${service.nombre}
                    <button class="delete_button" value="${service.id}">Delete</button>
                    </li>
                    `
    }
    servicesList.innerHTML = HTMLcontent;
    servicesQuantity.textContent = `Total Services: ${data.length}`;


    console.log(data, "within render");
    console.table(data);




    const deleteButton = document.querySelectorAll(".delete_button");
    for (const button of deleteButton) {
        button.addEventListener("click", (e) => {
            const buttonID = +e.target.value;


            Delete(buttonID);
        })
    }
}


const Delete = (id) => {

    const index = data.findIndex(deleteID => deleteID.id === id)
    data.splice(index, 1);
    deleteServices.textContent = `Deleted Services: ${allDeleted}`;
    allDeleted++;

    render()

}



GetServices()



