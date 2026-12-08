console.log("Users frontend javascript file");

$(function () {
  $(".member-status").on("change", function (e) {
    const id = e.target.id,
      memberStatus = $(`#${id}.member-status`).val();
    console.log("memberStatus:", memberStatus);

    axios
      .post("/admin/user/edit", { _id: id, memberStatus: memberStatus })
      .then((response) => {
        console.log("response:", response);
        const result = response.data;

        if (result.data) {
          console.log("User updated!");
          $(".member-status").blur();
        } else alert("User update failed!");
      })
      .catch((err) => {
        console.log(err);
        alert("User update failed!");
      });
  });
});

$(document).ready(function () {
  let selectedStatus = "ALL";

  const userSearch = $("#user-search");
  const userRows = $(".user-row");

  // Search and filter users
  function filterUsers() {
    const searchValue = userSearch.val().toLowerCase().trim();

    let count = 0;

    userRows.each(function () {
      const row = $(this);

      const userName = row.data("name").toLowerCase();
      const userPhone = String(row.data("phone"));

      const userStatus = row.find(".member-status").val();

      // Search by name or phone
      const matchesSearch =
        userName.includes(searchValue) || userPhone.includes(searchValue);

      // Filter by status
      const matchesStatus =
        selectedStatus === "ALL" || userStatus === selectedStatus;

      // Combine filters
      const isVisible = matchesSearch && matchesStatus;

      row.toggle(isVisible);

      if (isVisible) {
        count++;

        row.find(".user-number").text(count);
      }
    });

    // Update user count
    $("#visible-count").text(count);

    // Show empty results
    $("#no-users").toggle(count === 0);
  }

  // Search input
  userSearch.on("input", function () {
    filterUsers();
  });

  // Status filter buttons
  $(".user-filter").on("click", function () {
    selectedStatus = $(this).data("status");

    $(".user-filter").removeClass("active");

    $(this).addClass("active");

    filterUsers();
  });

  // Refilter when individual user status changes
  $(".member-status").on("change", function () {
    filterUsers();
  });

  // Initial filtering
  filterUsers();
});
