console.log("Products frontend javascript file");

$(function () {
  $("#process-btn").on("click", () => {
    $(".laptop-container").slideToggle(500);
    $("#process-btn").css("display", "none");
  });

  $("#cancel-btn").on("click", () => {
    $(".laptop-container").slideToggle(100);
    $("#process-btn").css("display", "flex");
  });

  $(".new-product-status").on("change", async function (e) {
    const id = e.target.id;
    const productStatus = $(`#${id}.new-product-status`).val();

    try {
      const response = await axios.post(`/admin/product/${id}`, {
        productStatus: productStatus,
      });
      console.log("response:", response);
      const result = response.data;
      if (result.data) {
        console.log("Product updated!");
        $(".new-product-status").blur();
      } else {
        alert("Product update failed!");
      }
    } catch (err) {
      console.log(err);
      alert("Product update failed!");
    }
  });
});

function validateForm() {
  const productName = $(".product-name").val(),
    productPrice = $(".product-price").val(),
    productLeftCount = $(".product-left-count").val(),
    productCollection = $(".product-collection").val(),
    productDesc = $(".product-desc").val(),
    productStatus = $(".product-status").val();

  if (
    productName === "" ||
    productPrice === "" ||
    productLeftCount === "" ||
    productCollection === "" ||
    productDesc === "" ||
    productStatus === ""
  ) {
    alert("Please insert all details");
    return false;
  } else return true;
}

function previewFileHandler(input, order) {
  const imgClassName = input.className;
  console.log("input:", input);

  const file = $(`.${imgClassName}`).get(0).files[0];
  const fileType = file["type"];
  const validImageType = ["image/jpg", "image/jpeg", "image/png"];

  if (!validImageType.includes(fileType)) {
    alert("Please insert only jpeg, jpg and png");
  } else {
    if (file) {
      const reader = new FileReader();
      reader.onload = function () {
        $(`#image-section-${order}`).attr("src", reader.result);
      };
      reader.readAsDataURL(file);
    }
  }
}

$(document).ready(function () {
  // Selected brand
  let selectedBrand = "ALL";

  // Search input
  const productSearch = $("#product-search");

  // Status dropdown
  const statusFilter = $("#status-filter");

  // Product rows
  const productRows = $(".product-row");

  // Filter function
  function filterProducts() {
    const searchValue = productSearch.val().toLowerCase().trim();
    const selectedStatus = statusFilter.val();

    let count = 0;

    productRows.each(function () {
      const row = $(this);

      // Get product information
      const productName = row.data("name").toLowerCase();
      const productDescription = (row.data("description") || "").toLowerCase();
      const productBrand = row.data("brand");

      // Get current status from select
      const productStatus = row.find(".new-product-status").val();

      // Search by name or description
      const matchesSearch =
        productName.includes(searchValue) ||
        productDescription.includes(searchValue);

      // Filter by brand
      const matchesBrand =
        selectedBrand === "ALL" || productBrand === selectedBrand;

      // Filter by status
      const matchesStatus =
        selectedStatus === "ALL" || productStatus === selectedStatus;

      // Combine filters
      const isVisible = matchesSearch && matchesBrand && matchesStatus;

      // Show or hide product
      row.toggle(isVisible);

      if (isVisible) {
        count++;

        row.find(".product-number").text(count);
      }
    });

    // Update product count
    $("#visible-count").text(count);

    // Show empty results message
    $("#no-products").toggle(count === 0);
  }

  // 1. Search products
  productSearch.on("input", function () {
    filterProducts();
  });

  // 2. Filter by brand
  $(".brand-filter").on("click", function () {
    selectedBrand = $(this).data("brand");

    // Remove active class from all buttons
    $(".brand-filter").removeClass("active");

    // Add active class to selected button
    $(this).addClass("active");

    filterProducts();
  });

  // 3. Filter by status
  statusFilter.on("change", function () {
    filterProducts();
  });

  // 4. Update filtering when product status changes
  $(".new-product-status").on("change", function () {
    filterProducts();
  });

  // Initial filtering
  filterProducts();
});
