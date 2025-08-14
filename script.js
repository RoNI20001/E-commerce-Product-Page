document.addEventListener("DOMContentLoaded", function () {
    const allContainers = document.querySelectorAll(".iconContainer");

    allContainers.forEach(container => {
      container.addEventListener("click", function () {
        const icon = container.querySelector(".myIcon");

        if (icon.classList.contains("material-symbols-outlined")) {
          container.innerHTML = 
          `
            <i class="myIcon fa-sharp fa-solid fa-heart" style="color: #ff0000; font-size: 24px; cursor: pointer;"></i>
          `;
        } else {
          container.innerHTML = `
            <span class="myIcon material-symbols-outlined" style=" cursor: pointer;">favorite</span>
          `;
        }
      });
    });
  });

