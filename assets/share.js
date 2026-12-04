(function () {
  var buttons = document.querySelectorAll(".share-button");
  if (!buttons.length) {
    return;
  }

  function showToast(message) {
    var toast = document.querySelector(".toastbox");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toastbox";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("toast-active");
    window.setTimeout(function () {
      toast.classList.remove("toast-active");
    }, 2200);
  }

  function onShare(event) {
    var url = window.location.href;
    var title = document.title;
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function (error) {
        if (error && error.name === "AbortError") {
          return;
        }
        copyUrl(url);
      });
      return;
    }
    copyUrl(url);
    event.preventDefault();
  }

  function copyUrl(url) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      showToast("Could not copy the page URL");
      return;
    }
    navigator.clipboard.writeText(url).then(
      function () {
        showToast("URL copied to clipboard");
      },
      function () {
        showToast("Could not copy the page URL");
      }
    );
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", onShare);
  });
})();
