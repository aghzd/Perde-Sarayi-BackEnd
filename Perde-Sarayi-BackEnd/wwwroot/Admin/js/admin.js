"use strict";


let deleteProductBtns = document.querySelectorAll(".delete-product-btn");

deleteProductBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let id = parseInt(this.getAttribute("data-id"));
        fetch(`/admin/product/delete/${id}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(response => {
                if (response.ok) {
                    btn.parentNode.parentNode.remove();
                }
                else {
                    alert("Delete failed.");
                }
            })
    });
});